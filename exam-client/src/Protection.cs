using System;
using System.Collections.Generic;
using System.Drawing;
using System.Windows.Forms;

namespace Forlab.Exam
{
    /* Hides the app's windows from screenshots and screen recordings. On Windows 10 (2004) and later a protected
       window is left out of every capture; behind the exam window a black curtain covers each screen, so a capture
       of the exam shows only black. Older Windows shows a protected window as black. The Windows lab
       (.github/exam-client/capture-probe.ps1) proves both on real Windows. */
    static class Protection
    {
        /* off only for the app's own tests against a test server on the same computer, so their screenshots show
           the screens (FORLAB_EXAM_UNPROTECTED=1 with FORLAB_EXAM_API=http://localhost:...) */
        public static bool Off;

        static readonly Dictionary<IntPtr, uint> protectedWindows = new Dictionary<IntPtr, uint>();
        static readonly List<Form> curtains = new List<Form>();

        public static uint Wanted()
        {
            var v = Native.WindowsVersion();
            return v.Major > 10 || (v.Major == 10 && v.Build >= 19041) ? Native.WDA_EXCLUDEFROMCAPTURE : Native.WDA_MONITOR;
        }

        public static void Protect(Form f)
        {
            if (Off) return;
            var h = f.Handle;
            var want = Wanted();
            var ok = Native.SetWindowDisplayAffinity(h, want);
            if (!ok && want == Native.WDA_EXCLUDEFROMCAPTURE) { want = Native.WDA_MONITOR; ok = Native.SetWindowDisplayAffinity(h, want); }
            if (ok) protectedWindows[h] = want;
            f.HandleDestroyed += (s, e) => protectedWindows.Remove(h);
        }

        /* windows whose protection someone removed from outside the app; puts it back */
        public static List<string> CheckAndRestore()
        {
            var lost = new List<string>();
            foreach (var kv in new List<KeyValuePair<IntPtr, uint>>(protectedWindows))
            {
                if (!Native.GetWindowDisplayAffinity(kv.Key, out var now)) continue;
                if (now == kv.Value) continue;
                lost.Add("affinity " + now.ToString("x") + " instead of " + kv.Value.ToString("x"));
                Native.SetWindowDisplayAffinity(kv.Key, kv.Value);
            }
            return lost;
        }

        public static void ShowCurtains(Form owner)
        {
            if (Off || curtains.Count > 0) return;
            foreach (var screen in Screen.AllScreens)
            {
                var c = new Form
                {
                    FormBorderStyle = FormBorderStyle.None, BackColor = Color.Black, ShowInTaskbar = false, StartPosition = FormStartPosition.Manual,
                    Bounds = screen.Bounds, Text = "", ControlBox = false, Name = "curtain"
                };
                c.Show();
                c.Bounds = screen.Bounds;
                curtains.Add(c);
            }
            owner.Activate();
            owner.BringToFront();
        }

        public static void HideCurtains()
        {
            foreach (var c in curtains) { try { c.Close(); c.Dispose(); } catch (Exception) { } }
            curtains.Clear();
        }
    }
}
