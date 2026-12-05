using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;

namespace KodArenaLauncher
{
    class Program
    {
        private static Process _nodeProcess = null;
        private static readonly object _lockObj = new object();
        private static bool _shuttingDown = false;

        static int Main(string[] args)
        {
            Console.OutputEncoding = Encoding.UTF8;

            bool noBrowser = false;
            int requestedPort = 3001;
            bool customPort = false;

            for (int i = 0; i < args.Length; i++)
            {
                string arg = args[i];
                if (string.Equals(arg, "--no-browser", StringComparison.OrdinalIgnoreCase))
                {
                    noBrowser = true;
                }
                else if (string.Equals(arg, "--port", StringComparison.OrdinalIgnoreCase) && i + 1 < args.Length)
                {
                    int parsed;
                    if (int.TryParse(args[i + 1], out parsed) && parsed > 0 && parsed <= 65535)
                    {
                        requestedPort = parsed;
                        customPort = true;
                    }
                    i++;
                }
            }

            int port = FindAvailablePort(requestedPort, 25);
            if (port < 0)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("HATA: " + requestedPort + " - " + (requestedPort + 24) + " araliginda bos port bulunamadi!");
                Console.ResetColor();
                if (!noBrowser)
                {
                    Console.WriteLine("Kapatmak icin Enter tusuna basin...");
                    Console.ReadLine();
                }
                return 1;
            }

            string rootDir = FindProjectRoot();
            if (rootDir == null)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("HATA: server\\index.js veya dist\\index.html bulunamadi!");
                Console.ResetColor();
                Console.WriteLine("Lutfen KODARENA.exe dosyasini proje klasoru icinde calistirin.");
                if (!noBrowser)
                {
                    Console.WriteLine("Kapatmak icin Enter tusuna basin...");
                    Console.ReadLine();
                }
                return 1;
            }

            if (!CheckNodeAvailable())
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("HATA: Bilgisayarda Node.js kurulu degil veya PATH uzerinde bulunamadi!");
                Console.ResetColor();
                Console.WriteLine("Lutfen https://nodejs.org adresinden LTS surumunu kurup tekrar deneyin.");
                if (!noBrowser)
                {
                    Console.WriteLine("Kapatmak icin Enter tusuna basin...");
                    Console.ReadLine();
                }
                return 1;
            }

            AppDomain.CurrentDomain.ProcessExit += delegate { StopNodeServer(); };
            Console.CancelKeyPress += delegate(object sender, ConsoleCancelEventArgs e)
            {
                e.Cancel = true;
                StopNodeServer();
                Environment.Exit(0);
            };

            Console.Clear();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("============================================================");
            Console.WriteLine("   KODARENA - Lise Kodlama Kulubu Oyun & Akademi Platformu  ");
            Console.WriteLine("============================================================");
            Console.ResetColor();
            Console.WriteLine("Proje Klasoru : " + rootDir);
            if (port != requestedPort)
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine("Bilgi: Port " + requestedPort + " baska bir uygulama tarafindan kullaniliyor; otomatik olarak port " + port + " secildi.");
                Console.ResetColor();
            }
            else if (customPort)
            {
                Console.WriteLine("Ozel Port     : " + port);
            }
            Console.WriteLine("Sunucu Portu  : " + port);
            Console.WriteLine("Sunucu baslatiliyor, lutfen bekleyin...");

            if (!StartNodeServer(rootDir, port))
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("Sunucu baslatilamadi!");
                Console.ResetColor();
                if (!noBrowser) Console.ReadLine();
                return 1;
            }

            string infoJson = WaitForServerReady(port, 15000);
            if (infoJson == null)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("HATA: Sunucu 15 saniye icinde yanit vermedi (port " + port + " mesgul olabilir).");
                Console.ResetColor();
                StopNodeServer();
                if (!noBrowser)
                {
                    Console.WriteLine("Kapatmak icin Enter tusuna basin...");
                    Console.ReadLine();
                }
                return 1;
            }

            string localUrl = "http://localhost:" + port;
            List<string> lanUrls = ParseLanUrls(infoJson);
            bool aiActive = Regex.IsMatch(infoJson, "\"aiConfigured\"\\s*:\\s*true");

            Console.WriteLine();
            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine("[HAZIR] KODARENA calisiyor!");
            Console.ResetColor();
            Console.WriteLine("  Kendi Bilgisayarindan : " + localUrl);
            Console.WriteLine("  Kod Hoca AI (OpenRouter): " + (aiActive
                ? "AKTIF (API anahtari .env uzerinden guvenle yuklendi)"
                : "Yerel Mod (AI icin .env dosyasina OPENROUTER_API_KEY ekleyin)"));
            if (lanUrls.Count > 0)
            {
                Console.WriteLine("  Okul / Wi-Fi Agindan  : (Arkadaslarin bunlardan biriyle baglanabilir)");
                foreach (string u in lanUrls)
                {
                    Console.WriteLine("    -> " + u);
                }
            }
            Console.WriteLine();
            Console.WriteLine("Durdurmak icin bu pencereyi kapatin veya CTRL+C / Enter basin.");

            if (!noBrowser)
            {
                try
                {
                    Process.Start(new ProcessStartInfo(localUrl) { UseShellExecute = true });
                }
                catch
                {
                    Console.WriteLine("Tarayici otomatik acilamadi. Su adresi elle acin: " + localUrl);
                }
            }

            if (noBrowser)
            {
                while (_nodeProcess != null && !_nodeProcess.HasExited && !_shuttingDown)
                {
                    Thread.Sleep(250);
                }
            }
            else
            {
                Console.ReadLine();
            }

            StopNodeServer();
            return 0;
        }

        private static int FindAvailablePort(int startPort, int maxAttempts)
        {
            for (int offset = 0; offset < maxAttempts; offset++)
            {
                int candidate = startPort + offset;
                if (candidate > 65535) break;
                if (IsPortAvailable(candidate))
                {
                    return candidate;
                }
            }
            return -1;
        }

        private static bool IsPortAvailable(int port)
        {
            TcpListener listener = null;
            try
            {
                listener = new TcpListener(IPAddress.Any, port);
                listener.Start();
                return true;
            }
            catch
            {
                return false;
            }
            finally
            {
                if (listener != null)
                {
                    try { listener.Stop(); } catch { }
                }
            }
        }

        private static string FindProjectRoot()
        {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string currentDir = Environment.CurrentDirectory;
            string[] candidates = new string[]
            {
                baseDir,
                Path.GetFullPath(Path.Combine(baseDir, "..")),
                currentDir,
                Path.GetFullPath(Path.Combine(currentDir, ".."))
            };

            foreach (string dir in candidates)
            {
                if (File.Exists(Path.Combine(dir, "server", "index.js")) &&
                    File.Exists(Path.Combine(dir, "dist", "index.html")))
                {
                    return dir;
                }
            }
            return null;
        }

        private static bool CheckNodeAvailable()
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo("node", "--version");
                psi.UseShellExecute = false;
                psi.CreateNoWindow = true;
                psi.RedirectStandardOutput = true;
                psi.RedirectStandardError = true;
                using (Process p = Process.Start(psi))
                {
                    p.WaitForExit(4000);
                    return p.ExitCode == 0;
                }
            }
            catch
            {
                return false;
            }
        }

        private static bool StartNodeServer(string rootDir, int port)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo("node", "server\\index.js");
                psi.WorkingDirectory = rootDir;
                psi.UseShellExecute = false;
                psi.CreateNoWindow = true;
                psi.RedirectStandardOutput = true;
                psi.RedirectStandardError = true;
                psi.EnvironmentVariables["PORT"] = port.ToString();

                Process p = new Process();
                p.StartInfo = psi;
                p.OutputDataReceived += delegate(object s, DataReceivedEventArgs e)
                {
                    if (!string.IsNullOrEmpty(e.Data))
                    {
                        Console.WriteLine("[SUNUCU] " + e.Data);
                    }
                };
                p.ErrorDataReceived += delegate(object s, DataReceivedEventArgs e)
                {
                    if (!string.IsNullOrEmpty(e.Data))
                    {
                        Console.WriteLine("[SUNUCU-ERR] " + e.Data);
                    }
                };

                p.Start();
                p.BeginOutputReadLine();
                p.BeginErrorReadLine();

                lock (_lockObj)
                {
                    _nodeProcess = p;
                }
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine("Node baslatma hatasi: " + ex.Message);
                return false;
            }
        }

        private static string WaitForServerReady(int port, int timeoutMs)
        {
            Stopwatch sw = Stopwatch.StartNew();
            string url = "http://127.0.0.1:" + port + "/api/server-info";

            while (sw.ElapsedMilliseconds < timeoutMs)
            {
                if (_nodeProcess != null && _nodeProcess.HasExited)
                {
                    return null;
                }

                try
                {
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Timeout = 1000;
                    req.Method = "GET";
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    {
                        if (resp.StatusCode == HttpStatusCode.OK)
                        {
                            using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                            {
                                return reader.ReadToEnd();
                            }
                        }
                    }
                }
                catch
                {
                    // Not ready yet
                }

                Thread.Sleep(250);
            }

            return null;
        }

        private static List<string> ParseLanUrls(string json)
        {
            List<string> urls = new List<string>();
            Match arrayMatch = Regex.Match(json, "\"lanUrls\"\\s*:\\s*\\[(.*?)\\]");
            if (!arrayMatch.Success) return urls;

            MatchCollection items = Regex.Matches(arrayMatch.Groups[1].Value, "\"(http[^\"]+)\"");
            foreach (Match m in items)
            {
                urls.Add(m.Groups[1].Value);
            }
            return urls;
        }

        private static void StopNodeServer()
        {
            lock (_lockObj)
            {
                _shuttingDown = true;
                if (_nodeProcess != null)
                {
                    try
                    {
                        if (!_nodeProcess.HasExited)
                        {
                            _nodeProcess.Kill();
                            _nodeProcess.WaitForExit(2000);
                        }
                    }
                    catch
                    {
                        // Ignore cleanup errors
                    }
                    _nodeProcess = null;
                }
            }
        }
    }
}
