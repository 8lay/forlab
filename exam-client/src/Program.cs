using System;
using System.Drawing;
using System.Threading;
using System.Windows.Forms;

namespace Forlab.Exam
{
    static class App
    {
        public static Icon Icon;

        [STAThread]
        static void Main()
        {
            /* one copy at a time */
            using (var single = new Mutex(true, "Local\\ForlabExamApp", out var first))
            {
                if (!first) { MessageBox.Show("The Forlab exam app is already open.", "Forlab exam", MessageBoxButtons.OK, MessageBoxIcon.Information); return; }
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                using (var g = Graphics.FromHwnd(IntPtr.Zero)) Ui.Scale = g.DpiX / 96f;
                try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch (Exception) { Icon = SystemIcons.Application; }
                var api = Environment.GetEnvironmentVariable("FORLAB_EXAM_API") ?? "";
                /* screenshots of the screens are allowed only for the app's own tests, against a test server on this computer */
                Protection.Off = Environment.GetEnvironmentVariable("FORLAB_EXAM_UNPROTECTED") == "1" && (api.StartsWith("http://localhost:") || api.StartsWith("http://127.0.0.1:"));
                Application.ThreadException += (s, e) => MessageBox.Show("Something went wrong in the exam app: " + e.Exception.Message, "Forlab exam");
                Application.Run(new MainForm());
            }
        }
    }
}
