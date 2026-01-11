const { ipcRenderer } = require('electron');

class Browser {
    constructor() {
        this.tabs = [];
        this.activeTabId = null;
        this.tabCounter = 0;
        this.homePage = 'https://www.bilibili.com';
        
        this.initElements();
        this.initEventListeners();
        this.createNewTab(this.homePage);
    }

    initElements() {
        this.backBtn = document.getElementById('backBtn');
        this.forwardBtn = document.getElementById('forwardBtn');
        this.refreshBtn = document.getElementById('refreshBtn');
        this.homeBtn = document.getElementById('homeBtn');
        this.urlInput = document.getElementById('urlInput');
        this.goBtn = document.getElementById('goBtn');
        this.newTabBtn = document.getElementById('newTabBtn');
        this.closeTabBtn = document.getElementById('closeTabBtn');
        this.tabsList = document.getElementById('tabsList');
        this.webviewContainer = document.getElementById('webviewContainer');
    }

    initEventListeners() {
        this.backBtn.addEventListener('click', () => this.goBack());
        this.forwardBtn.addEventListener('click', () => this.goForward());
        this.refreshBtn.addEventListener('click', () => this.refresh());
        this.homeBtn.addEventListener('click', () => this.goHome());
        this.goBtn.addEventListener('click', () => this.navigate());
        this.newTabBtn.addEventListener('click', () => this.createNewTab(this.homePage));
        this.closeTabBtn.addEventListener('click', () => this.closeActiveTab());
        
        this.urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.navigate();
            }
        });

        this.urlInput.addEventListener('focus', () => {
            this.urlInput.select();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'F12') {
                e.preventDefault();
                this.toggleDevTools();
            }
        });
    }

    toggleDevTools() {
        ipcRenderer.send('toggle-devtools');
    }

    createNewTab(url = this.homePage) {
        const tabId = ++this.tabCounter;
        const tab = {
            id: tabId,
            title: '新标签页',
            url: url,
            webview: null
        };

        this.tabs.push(tab);
        this.createTabElement(tab);
        this.createWebviewElement(tab);
        this.activateTab(tabId);
    }

    createTabElement(tab) {
        const tabElement = document.createElement('div');
        tabElement.className = 'tab';
        tabElement.dataset.tabId = tab.id;
        tabElement.innerHTML = `
            <span class="tab-title">${tab.title}</span>
            <button class="tab-close" data-tab-id="${tab.id}">×</button>
        `;
        
        tabElement.addEventListener('click', (e) => {
            if (!e.target.classList.contains('tab-close')) {
                this.activateTab(tab.id);
            }
        });

        tabElement.querySelector('.tab-close').addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeTab(tab.id);
        });

        this.tabsList.appendChild(tabElement);
    }

    createWebviewElement(tab) {
        const webview = document.createElement('webview');
        webview.id = `webview-${tab.id}`;
        webview.src = this.formatUrl(tab.url);
        webview.partition = `persist:tab-${tab.id}`;
        webview.nodeintegration = false;
        webview.contextIsolation = true;
        webview.allowpopups = true;
        webview.enableremotemodule = false;
        
        webview.addEventListener('new-window', (e) => {
            e.preventDefault();
            this.createNewTab(e.url);
        });
        
        webview.addEventListener('did-start-loading', () => {
            this.updateNavigationButtons();
        });

        webview.addEventListener('did-stop-loading', () => {
            this.updateNavigationButtons();
            this.updateUrlBar();
        });

        webview.addEventListener('page-title-updated', (e) => {
            tab.title = e.title || '新标签页';
            this.updateTabTitle(tab);
        });

        webview.addEventListener('did-navigate', (e) => {
            tab.url = e.url;
            this.updateUrlBar();
        });

        webview.addEventListener('did-navigate-in-page', (e) => {
            tab.url = e.url;
            this.updateUrlBar();
        });

        webview.addEventListener('dom-ready', () => {
            this.updateUrlBar();
        });

        webview.addEventListener('did-fail-load', (e) => {
            console.error(`Webview ${tab.id} failed to load:`, e);
        });

        this.webviewContainer.appendChild(webview);
        tab.webview = webview;
    }

    activateTab(tabId) {
        if (this.activeTabId === tabId) return;

        const prevActiveTab = this.tabs.find(t => t.id === this.activeTabId);
        if (prevActiveTab && prevActiveTab.webview) {
            prevActiveTab.webview.classList.remove('active');
        }

        const newActiveTab = this.tabs.find(t => t.id === tabId);
        if (newActiveTab && newActiveTab.webview) {
            newActiveTab.webview.classList.add('active');
            this.activeTabId = tabId;
            this.updateUrlBar();
            this.updateNavigationButtons();
        }

        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
            if (parseInt(tab.dataset.tabId) === tabId) {
                tab.classList.add('active');
            }
        });
    }

    closeTab(tabId) {
        const tabIndex = this.tabs.findIndex(t => t.id === tabId);
        if (tabIndex === -1) return;

        const tab = this.tabs[tabIndex];
        
        if (tab.webview) {
            tab.webview.remove();
        }

        const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
        if (tabElement) {
            tabElement.remove();
        }

        this.tabs.splice(tabIndex, 1);

        if (this.tabs.length === 0) {
            this.createNewTab(this.homePage);
        } else if (this.activeTabId === tabId) {
            const newActiveIndex = Math.min(tabIndex, this.tabs.length - 1);
            this.activateTab(this.tabs[newActiveIndex].id);
        }
    }

    closeActiveTab() {
        if (this.tabs.length <= 1) return;
        this.closeTab(this.activeTabId);
    }

    navigate() {
        const url = this.urlInput.value.trim();
        if (!url) return;

        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview) {
            activeTab.url = url;
            activeTab.webview.src = this.formatUrl(url);
        }
    }

    goBack() {
        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview && activeTab.webview.canGoBack()) {
            activeTab.webview.goBack();
        }
    }

    goForward() {
        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview && activeTab.webview.canGoForward()) {
            activeTab.webview.goForward();
        }
    }

    refresh() {
        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview) {
            activeTab.webview.reload();
        }
    }

    goHome() {
        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview) {
            activeTab.url = this.homePage;
            activeTab.webview.src = this.homePage;
        }
    }

    updateUrlBar() {
        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview) {
            this.urlInput.value = activeTab.url || '';
        }
    }

    updateTabTitle(tab) {
        const tabElement = document.querySelector(`.tab[data-tab-id="${tab.id}"]`);
        if (tabElement) {
            const titleElement = tabElement.querySelector('.tab-title');
            if (titleElement) {
                titleElement.textContent = tab.title || '新标签页';
            }
        }
    }

    updateNavigationButtons() {
        const activeTab = this.tabs.find(t => t.id === this.activeTabId);
        if (activeTab && activeTab.webview) {
            this.backBtn.disabled = !activeTab.webview.canGoBack();
            this.forwardBtn.disabled = !activeTab.webview.canGoForward();
        }
    }

    formatUrl(url) {
        if (!url) return this.homePage;
        
        if (url.startsWith('http://') || url.startsWith('https://')) {
            return url;
        }
        
        if (url.includes('.') && !url.includes(' ')) {
            return `https://${url}`;
        }
        
        return `https://www.bing.com/search?q=${encodeURIComponent(url)}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Browser();
});