# Proves, on a real Windows desktop, that a window can hide itself from screenshots and screen recorders.
# It opens a solid red window, captures the screen the way screenshot tools do (GDI), and also asks the window to
# draw itself (PrintWindow), first with no protection and then with each display-affinity setting.
# Pictures of every capture are saved to probe-shots/ (uploaded by the workflow).
$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path probe-shots | Out-Null
Add-Type -ReferencedAssemblies System.Windows.Forms, System.Drawing -TypeDefinition @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;

public static class CaptureProbe {
  [DllImport("user32.dll", SetLastError = true)] static extern bool SetWindowDisplayAffinity(IntPtr hWnd, uint affinity);
  [DllImport("user32.dll", SetLastError = true)] static extern bool GetWindowDisplayAffinity(IntPtr hWnd, out uint affinity);
  [DllImport("user32.dll", SetLastError = true)] static extern bool PrintWindow(IntPtr hWnd, IntPtr hdc, uint flags);

  public static string Failures = "";

  static void Pump(int ms) {
    DateTime end = DateTime.Now.AddMilliseconds(ms);
    while (DateTime.Now < end) { Application.DoEvents(); Thread.Sleep(20); }
  }

  static double Share(Bitmap b, Func<Color, bool> test) {
    int hit = 0, n = 0;
    for (int y = 2; y < b.Height; y += 6) for (int x = 2; x < b.Width; x += 6) { n++; if (test(b.GetPixel(x, y))) hit++; }
    return n == 0 ? 0 : (double)hit / n;
  }
  static bool IsRed(Color c) { return c.R > 200 && c.G < 70 && c.B < 70; }
  static bool IsBlack(Color c) { return c.R < 25 && c.G < 25 && c.B < 25; }

  static Bitmap FromScreen(Rectangle r) {
    Bitmap b = new Bitmap(r.Width, r.Height);
    using (Graphics g = Graphics.FromImage(b)) g.CopyFromScreen(r.Location, Point.Empty, r.Size);
    return b;
  }
  static Bitmap FromPrintWindow(IntPtr h, Size s) {
    Bitmap b = new Bitmap(s.Width, s.Height);
    using (Graphics g = Graphics.FromImage(b)) { IntPtr dc = g.GetHdc(); PrintWindow(h, dc, 2); g.ReleaseHdc(dc); }
    return b;
  }

  static void Check(StringBuilder sb, string label, string file, Bitmap shot, double minRed, double maxRed, double minBlack) {
    double red = Share(shot, IsRed), black = Share(shot, IsBlack);
    shot.Save("probe-shots\\" + file + ".png", ImageFormat.Png);
    bool ok = red >= minRed && red <= maxRed && black >= minBlack;
    sb.AppendLine(String.Format("{0,-58} red {1,4:P0}  black {2,4:P0}  {3}", label, red, black, ok ? "as expected" : "UNEXPECTED"));
    if (!ok) Failures += label + "; ";
  }

  public static string Run() {
    StringBuilder sb = new StringBuilder();
    sb.AppendLine("Windows " + Environment.OSVersion.Version + ", interactive session: " + Environment.UserInteractive);
    Form f = new Form();
    f.FormBorderStyle = FormBorderStyle.None; f.BackColor = Color.Red; f.StartPosition = FormStartPosition.Manual;
    f.Location = new Point(120, 120); f.Size = new Size(420, 300); f.TopMost = true; f.ShowInTaskbar = false;
    f.Show(); Pump(1500);
    Rectangle r = new Rectangle(f.Location, f.Size); IntPtr h = f.Handle;

    Check(sb, "1. no protection, screen capture (should be red)", "1-none-screen", FromScreen(r), 0.9, 1, 0);
    Check(sb, "1. no protection, PrintWindow (should be red)", "1-none-printwindow", FromPrintWindow(h, f.Size), 0.9, 1, 0);

    uint now;
    bool set = SetWindowDisplayAffinity(h, 0x11); int err = Marshal.GetLastWin32Error(); GetWindowDisplayAffinity(h, out now);
    sb.AppendLine("SetWindowDisplayAffinity(WDA_EXCLUDEFROMCAPTURE) returned " + set + " (error " + err + "), affinity now 0x" + now.ToString("X"));
    if (!set) Failures += "WDA_EXCLUDEFROMCAPTURE refused; ";
    Pump(1500);
    Check(sb, "2. EXCLUDEFROMCAPTURE, screen capture (no red)", "2-exclude-screen", FromScreen(r), 0, 0.02, 0);
    Check(sb, "2. EXCLUDEFROMCAPTURE, PrintWindow (report only)", "2-exclude-printwindow", FromPrintWindow(h, f.Size), 0, 1, 0);

    set = SetWindowDisplayAffinity(h, 0x1); err = Marshal.GetLastWin32Error(); GetWindowDisplayAffinity(h, out now);
    sb.AppendLine("SetWindowDisplayAffinity(WDA_MONITOR) returned " + set + " (error " + err + "), affinity now 0x" + now.ToString("X"));
    Pump(1500);
    Check(sb, "3. MONITOR, screen capture (no red)", "3-monitor-screen", FromScreen(r), 0, 0.02, 0);
    Check(sb, "3. MONITOR, PrintWindow (report only)", "3-monitor-printwindow", FromPrintWindow(h, f.Size), 0, 1, 0);

    SetWindowDisplayAffinity(h, 0); Pump(1500);
    Check(sb, "4. protection removed, screen capture (red again)", "4-off-screen", FromScreen(r), 0.9, 1, 0);

    // 5. A protected window is invisible to capture: tools see whatever is behind it. The exam client puts a plain
    //    black "curtain" window (not protected) behind the exam, so a screenshot or recording shows solid black.
    f.Hide(); Pump(300);
    Form curtain = new Form();
    curtain.FormBorderStyle = FormBorderStyle.None; curtain.BackColor = Color.Black; curtain.StartPosition = FormStartPosition.Manual;
    curtain.Location = new Point(60, 60); curtain.Size = new Size(560, 420); curtain.TopMost = true; curtain.ShowInTaskbar = false;
    curtain.Show(); Pump(500);
    f.Show(); f.BringToFront(); SetWindowDisplayAffinity(h, 0x11); Pump(1500);
    Check(sb, "5. EXCLUDEFROMCAPTURE over a black curtain (solid black)", "5-curtain-screen", FromScreen(r), 0, 0.02, 0.97);
    curtain.Close(); f.Close();
    return sb.ToString();
  }
}
"@
$report = [CaptureProbe]::Run()
Write-Host $report
$report | Out-File -Encoding utf8 probe-shots\report.txt
if ([CaptureProbe]::Failures) { Write-Host "::error::Capture probe: $([CaptureProbe]::Failures)"; exit 1 }
Write-Host "Capture probe passed: the window is hidden from screen capture."
