using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace Forlab.Exam
{
    /* Watches for screenshots, screen recordings and tampering while an exam is open, and reports what it saw.
       It never punishes anyone itself: the server decides (api/exams.js, judge()). A report is "verified" only when
       at least two different signals the server accepts point the same way within a few seconds; anything less is
       sent as "suspected", which the server only logs. Software that is merely installed or idle is never a signal
       on its own. The keys are only watched, never blocked. */
    sealed class Guard : IDisposable
    {
        /* the server's accepted signals (ACCEPTED_SIGNALS in api/exams.js); the server checks again */
        static readonly Dictionary<string, HashSet<string>> Accepted = new Dictionary<string, HashSet<string>>
        {
            ["recording"] = new HashSet<string> { "capture-api-active", "recorder-capturing", "duplication-active", "capture-hook-in-process", "capture-device-feed", "recording-file-growing", "recorder-log-recording", "recorder-running", "recording-hotkey" },
            ["screenshot"] = new HashSet<string> { "printscreen-key", "snip-hotkey", "snipping-tool-opened", "clipboard-image-new", "screenshot-file-created" },
            ["tamper"] = new HashSet<string> { "debugger-attached", "binary-hash-mismatch", "code-patched-in-memory", "injected-module", "request-signature-invalid", "capture-protection-removed" }
        };

        /* programs that record the screen (lower-case process names, without .exe); one running is never enough */
        static readonly HashSet<string> Recorders = new HashSet<string>
        {
            "obs64", "obs32", "obs", "bdcam", "bandicam", "camtasiarecorder", "camrec", "screenrec", "action", "fraps", "xsplit.core",
            "xsplitbroadcaster", "flashbackrecorder", "icecreamscreenrecorder", "apowerrec", "screenpresso", "debut", "loom",
            "streamlabs obs", "gamebar", "gamebarftserver", "sharex", "snagit32", "snagiteditor", "snagitcapture", "screentogif"
        };
        static readonly HashSet<string> Snippers = new HashSet<string> { "snippingtool", "screenclippinghost", "screensketch" };
        static readonly string[] ImageExt = { ".png", ".jpg", ".jpeg", ".bmp", ".gif", ".webp" };
        static readonly string[] VideoExt = { ".mp4", ".mkv", ".flv", ".avi", ".mov", ".webm", ".wmv", ".ts", ".m4v" };

        sealed class Signal { public long At; public string Category, Code, Detail; public bool Sent; }

        readonly Control ui;
        readonly Action<string, bool, List<Signal>> sendReport;
        readonly List<Signal> signals = new List<Signal>();
        readonly Dictionary<string, long> lastSent = new Dictionary<string, long>();
        readonly System.Windows.Forms.Timer tick = new System.Windows.Forms.Timer { Interval = 1500 };
        readonly List<FileSystemWatcher> watchers = new List<FileSystemWatcher>();
        readonly Dictionary<string, long> growing = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        readonly HashSet<string> knownModules = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        readonly HashSet<int> seenSnippers = new HashSet<int>();
        readonly Native.HookProc hookProc;
        IntPtr hook = IntPtr.Zero;
        uint clipboardSeqAtStart;
        long startedAt;
        int tickCount;
        bool running;

        public Guard(Control ui, Action<string, bool, List<object>> onReport)
        {
            this.ui = ui;
            sendReport = (category, verified, list) => onReport(category, verified, list.Select((s) => (object)new Dictionary<string, object> { ["code"] = s.Code, ["detail"] = s.Detail ?? "" }).ToList());
            hookProc = KeyboardHook;
            tick.Tick += (s, e) => Tick();
        }

        public void Start()
        {
            if (running) return;
            running = true;
            startedAt = Api.LocalNow();
            signals.Clear();
            lastSent.Clear();
            clipboardSeqAtStart = Native.GetClipboardSequenceNumber();
            seenSnippers.Clear();
            foreach (var p in SafeProcesses()) if (Snippers.Contains(Name(p))) seenSnippers.Add(p.Id);
            try { hook = Native.SetWindowsHookEx(Native.WH_KEYBOARD_LL, hookProc, Native.GetModuleHandle(null), 0); } catch (Exception) { hook = IntPtr.Zero; }
            Watch();
            tick.Start();
            Tick();
        }

        public void Stop()
        {
            running = false;
            tick.Stop();
            if (hook != IntPtr.Zero) { Native.UnhookWindowsHookEx(hook); hook = IntPtr.Zero; }
            foreach (var w in watchers) { try { w.EnableRaisingEvents = false; w.Dispose(); } catch (Exception) { } }
            watchers.Clear();
            growing.Clear();
        }

        public void Dispose() { Stop(); tick.Dispose(); }

        void Add(string category, string code, string detail)
        {
            if (!running) return;
            var now = Api.LocalNow();
            /* the same signal again within 3 seconds is the same event */
            if (signals.Any((s) => s.Code == code && now - s.At < 3000)) return;
            signals.Add(new Signal { At = now, Category = category, Code = code, Detail = detail });
            /* let the other signals of the same attempt arrive, then decide */
            var t = new System.Windows.Forms.Timer { Interval = 4000 };
            t.Tick += (s, e) => { t.Stop(); t.Dispose(); Decide(category); };
            t.Start();
        }

        void Decide(string category)
        {
            if (!running) return;
            var now = Api.LocalNow();
            var window = signals.Where((s) => s.Category == category && now - s.At < 20000).ToList();
            var fresh = window.Where((s) => !s.Sent).ToList();
            if (fresh.Count == 0) return;
            var strong = new HashSet<string>(window.Where((s) => Accepted[category].Contains(s.Code)).Select((s) => s.Code));
            var verified = strong.Count >= 2;
            /* a lone "recorder running" is not worth a report (idle software never counts) */
            if (!verified && fresh.All((s) => s.Code == "recorder-running")) return;
            if (!verified && lastSent.TryGetValue(category, out var last) && now - last < 10000) return;
            foreach (var s in window) s.Sent = true;
            lastSent[category] = now;
            sendReport(category, verified, window);
        }

        /* ------------------------------------------------------------- keys (watched, never blocked) */
        IntPtr KeyboardHook(int nCode, IntPtr wParam, IntPtr lParam)
        {
            try
            {
                if (nCode >= 0 && running && (wParam == (IntPtr)Native.WM_KEYDOWN || wParam == (IntPtr)Native.WM_SYSKEYDOWN))
                {
                    var k = (Native.KBDLLHOOKSTRUCT)Marshal.PtrToStructure(lParam, typeof(Native.KBDLLHOOKSTRUCT));
                    bool Down(int vk) => (Native.GetAsyncKeyState(vk) & 0x8000) != 0;
                    var win = Down(Native.VK_LWIN) || Down(Native.VK_RWIN);
                    if (k.vkCode == Native.VK_SNAPSHOT) Add("screenshot", "printscreen-key", win ? "Win+Print Screen" : Down(Native.VK_MENU) ? "Alt+Print Screen" : "Print Screen");
                    else if (k.vkCode == 'S' && win && Down(Native.VK_SHIFT)) Add("screenshot", "snip-hotkey", "Win+Shift+S");
                    else if (k.vkCode == 'R' && win && Down(Native.VK_MENU)) Add("recording", "recording-hotkey", "Win+Alt+R");
                    else if (k.vkCode == 'G' && win) Add("recording", "gamebar-hotkey", "Win+G");
                }
            }
            catch (Exception) { }
            return Native.CallNextHookEx(hook, nCode, wParam, lParam);
        }

        /* ------------------------------------------------------------- the clipboard (WM_CLIPBOARDUPDATE from the main window) */
        public void ClipboardChanged()
        {
            if (!running) return;
            if (Native.GetClipboardSequenceNumber() == clipboardSeqAtStart) return;
            if (Native.IsClipboardFormatAvailable(Native.CF_BITMAP) || Native.IsClipboardFormatAvailable(Native.CF_DIB) || Native.IsClipboardFormatAvailable(Native.CF_DIBV5))
                Add("screenshot", "clipboard-image-new", "a new picture on the clipboard");
        }

        /* ------------------------------------------------------------- new screenshot and video files */
        void Watch()
        {
            string Known(Environment.SpecialFolder f) { try { return Environment.GetFolderPath(f); } catch (Exception) { return null; } }
            var pictures = Known(Environment.SpecialFolder.MyPictures);
            var videos = Known(Environment.SpecialFolder.MyVideos);
            var docs = Known(Environment.SpecialFolder.MyDocuments);
            var desktop = Known(Environment.SpecialFolder.DesktopDirectory);
            var oneDrive = Environment.GetEnvironmentVariable("OneDrive");
            var folders = new List<(string path, bool deep)>
            {
                (pictures, false), (Combine(pictures, "Screenshots"), false), (desktop, false), (Combine(oneDrive, "Pictures\\Screenshots"), false),
                (Combine(oneDrive, "Pictures"), false), (Combine(docs, "ShareX\\Screenshots"), true), (Combine(pictures, "Greenshot"), false),
                (videos, false), (Combine(videos, "Captures"), false), (Combine(videos, "Screen Recordings"), false), (Combine(docs, "Bandicam"), false)
            };
            foreach (var (path, deep) in folders.Distinct())
            {
                if (string.IsNullOrEmpty(path) || !Directory.Exists(path)) continue;
                try
                {
                    var w = new FileSystemWatcher(path) { IncludeSubdirectories = deep, NotifyFilter = NotifyFilters.FileName | NotifyFilters.Size | NotifyFilters.LastWrite };
                    w.Created += (s, e) => OnFile(e.FullPath);
                    w.Renamed += (s, e) => OnFile(e.FullPath);
                    w.EnableRaisingEvents = true;
                    watchers.Add(w);
                }
                catch (Exception) { }
            }
        }

        static string Combine(string a, string b) => string.IsNullOrEmpty(a) ? null : Path.Combine(a, b);

        void OnFile(string path)
        {
            /* FileSystemWatcher calls from another thread */
            try { ui.BeginInvoke((Action)(() => NewFile(path))); } catch (Exception) { }
        }

        void NewFile(string path)
        {
            if (!running) return;
            var ext = Path.GetExtension(path).ToLowerInvariant();
            if (ImageExt.Contains(ext)) Add("screenshot", "screenshot-file-created", Path.GetFileName(path));
            else if (VideoExt.Contains(ext) && !growing.ContainsKey(path)) growing[path] = Size(path);
        }

        static long Size(string path) { try { return new FileInfo(path).Length; } catch (Exception) { return -1; } }

        /* ------------------------------------------------------------- every 1.5 seconds */
        void Tick()
        {
            if (!running) return;
            tickCount++;
            var procs = SafeProcesses();
            var names = new HashSet<string>(procs.Select(Name));

            /* a snipping tool opened after the exam began */
            foreach (var p in procs)
                if (Snippers.Contains(Name(p)) && seenSnippers.Add(p.Id)) Add("screenshot", "snipping-tool-opened", Name(p));

            /* a recorder running: only ever counted together with real evidence of recording */
            var rec = names.Where(Recorders.Contains).ToList();
            if (rec.Count > 0 && tickCount % 4 == 1) Add("recording", "recorder-running", string.Join(", ", rec));

            /* a new video file that keeps growing */
            foreach (var path in growing.Keys.ToList())
            {
                var size = Size(path);
                if (size > growing[path] && size > 0) { Add("recording", "recording-file-growing", Path.GetFileName(path)); growing.Remove(path); }
                else growing[path] = Math.Max(growing[path], size);
            }

            /* OBS Studio writes "==== Recording Start" and "==== Recording Stop" into its log */
            if ((names.Contains("obs64") || names.Contains("obs32") || names.Contains("obs")) && tickCount % 2 == 0 && ObsIsRecording())
                Add("recording", "recorder-log-recording", "OBS Studio's log says it is recording");

            /* tampering */
            var dbg = false;
            try { Native.CheckRemoteDebuggerPresent(Native.GetCurrentProcess(), ref dbg); } catch (Exception) { }
            if (Native.IsDebuggerPresent() || dbg || Debugger.IsAttached) Add("tamper", "debugger-attached", "a debugger is attached to the exam app");
            foreach (var lost in Protection.CheckAndRestore()) Add("tamper", "capture-protection-removed", lost);
            if (tickCount % 4 == 1) CheckModules();
        }

        bool ObsIsRecording()
        {
            try
            {
                var dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "obs-studio", "logs");
                if (!Directory.Exists(dir)) return false;
                var newest = new DirectoryInfo(dir).GetFiles("*.txt").OrderByDescending((f) => f.LastWriteTimeUtc).FirstOrDefault();
                if (newest == null) return false;
                string tail;
                using (var fs = new FileStream(newest.FullName, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
                {
                    var len = Math.Min(fs.Length, 512 * 1024);
                    fs.Seek(-len, SeekOrigin.End);
                    var buf = new byte[len];
                    var read = fs.Read(buf, 0, (int)len);
                    tail = Encoding.UTF8.GetString(buf, 0, read);
                }
                return tail.LastIndexOf("==== Recording Start", StringComparison.Ordinal) > tail.LastIndexOf("==== Recording Stop", StringComparison.Ordinal);
            }
            catch (Exception) { return false; }
        }

        /* a DLL loaded into the exam app from outside Windows and outside the app's folder, with no valid signature */
        void CheckModules()
        {
            var windir = Environment.GetFolderPath(Environment.SpecialFolder.Windows);
            var appDir = Path.GetDirectoryName(Application.ExecutablePath);
            try
            {
                foreach (ProcessModule m in Process.GetCurrentProcess().Modules)
                {
                    var path = m.FileName;
                    if (string.IsNullOrEmpty(path) || !knownModules.Add(path)) continue;
                    if (path.StartsWith(windir, StringComparison.OrdinalIgnoreCase) || path.StartsWith(appDir, StringComparison.OrdinalIgnoreCase)) continue;
                    if (!Native.IsSigned(path)) Add("tamper", "injected-module", Path.GetFileName(path));
                }
            }
            catch (Exception) { }
        }

        static List<Process> SafeProcesses() { try { return Process.GetProcesses().ToList(); } catch (Exception) { return new List<Process>(); } }
        static string Name(Process p) { try { return p.ProcessName.ToLowerInvariant(); } catch (Exception) { return ""; } }
    }
}
