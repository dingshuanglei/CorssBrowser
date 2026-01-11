

# CorssBrowser

CorssBrowser 是一个基于 ElectronNET 和 ASP.NET Core 构建的跨平台浏览器应用。该项目将现代 Web 技术与桌面应用开发相结合，提供多标签页浏览、地址栏导航、开发者工具等核心浏览器功能。

## 功能特性

- **多标签页管理**：支持创建、激活和关闭多个标签页
- **地址栏导航**：集成 URL 输入框，支持快速导航
- **页面控制**：前进、后退、刷新、返回主页功能
- **开发者工具**：内置开发者工具支持，方便调试
- **跨平台支持**：基于 ElectronNET，可在 Windows、Linux、macOS 等平台运行
- **系统集成**：支持系统托盘、剪贴板、通知等功能

## 技术栈

- **前端**：HTML5、CSS3、JavaScript
- **后端**：ASP.NET Core
- **桌面框架**：ElectronNET
- **通信协议**：Socket.IO

## 项目结构

```
CorssBrowser/
├── CorssBrowser/                 # 主项目源码
│   ├── Program.cs               # 程序入口
│   ├── wwwroot/                 # 静态资源
│   │   ├── css/browser.css      # 浏览器样式
│   │   ├── index.html           # 主页面
│   │   └── js/browser.js        # 浏览器逻辑
│   └── Properties/              # 项目配置
├── publish_linux/               # Linux 发布版本
│   ├── api/                     # Electron API 封装
│   ├── ElectronHostHook/        # Electron 主机钩子
│   ├── main.js                  # Electron 主进程
│   └── package.json             # 包配置
└── LICENSE                      # 许可证文件
```

## 环境要求

- .NET 8.0 或更高版本
- Node.js 18.x 或更高版本
- ElectronNET CLI 工具

## 安装指南

### 1. 安装依赖

```bash
# 安装 ElectronNET CLI 工具
dotnet tool install ElectronNET.CLI -g
```

### 2. 运行项目

```bash
# 进入项目目录
cd CorssBrowser

# 启动开发模式
electronize start
```

### 3. 构建发布版本

```bash
# Windows 版本
electronize build /target win

# Linux 版本
electronize build /target linux

# macOS 版本
electronize build /target osx
```

## 使用说明

### 基本操作

1. **新建标签页**：点击工具栏上的新建按钮或使用快捷键
2. **切换标签页**：点击对应的标签页即可切换
3. **关闭标签页**：点击标签页上的关闭按钮
4. **地址导航**：在地址栏输入网址后按回车或点击前往按钮

### 键盘快捷键

- `Ctrl+T`：新建标签页
- `Ctrl+W`：关闭当前标签页
- `Ctrl+R`：刷新页面
- `F12`：打开开发者工具

## API 文档

项目提供了丰富的 Electron API 封装，位于 `publish_linuxapi/` 目录下：

| 模块 | 功能 |
|------|------|
| `app.js` | 应用生命周期管理 |
| `browserWindows.js` | 浏览器窗口管理 |
| `browserView.js` | 浏览器视图管理 |
| `clipboard.js` | 剪贴板操作 |
| `dialog.js` | 对话框交互 |
| `notification.js` | 系统通知 |
| `tray.js` | 系统托盘 |
| `menu.js` | 菜单管理 |

## 许可证

本项目采用 MIT 许可证开源。

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进项目。

## 联系方式

项目托管于 [Gitee](https://gitee.com/dingshuanglei/CorssBrowser)，如有问题请在项目页面提交 Issue。