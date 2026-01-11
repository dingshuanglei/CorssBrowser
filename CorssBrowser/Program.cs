using ElectronNET.API;
using ElectronNET.API.Entities;

namespace CorssBrowser
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Services.AddElectron();

            builder.UseElectron(args, async () =>
            {
                var browserWindow = await Electron.WindowManager.CreateWindowAsync(
                    new BrowserWindowOptions 
                    { 
                        Show = false, 
                        AutoHideMenuBar = true,
                        Width = 1200,
                        Height = 800,
                        WebPreferences = new WebPreferences
                        {
                            NodeIntegration = true,
                            ContextIsolation = false,
                            WebviewTag = true,
                            Sandbox = false,
                            DevTools = true
                        }
                    });

                Electron.IpcMain.On("toggle-devtools", (args) =>
                {
                    browserWindow.WebContents.ToggleDevTools();
                });

                browserWindow.OnReadyToShow += () => 
                {
                    browserWindow.Show();
                };
                browserWindow.LoadURL($"file://{Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "index.html")}");
            });

            var app = builder.Build();

            app.UseStaticFiles();

            app.Run();
        }
    }
}
