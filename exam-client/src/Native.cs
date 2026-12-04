using System;
using System.Runtime.InteropServices;

namespace Forlab.Exam
{
    /* The Windows functions the app calls. */
    static class Native
    {
        /* screen-capture protection: WDA_EXCLUDEFROMCAPTURE (Windows 10 2004 and later) leaves the window out of every
           capture; WDA_MONITOR (older Windows) shows it black. Proven on real Windows by .github/exam-client/. */
        public const uint WDA_NONE = 0x0, WDA_MONITOR = 0x1, WDA_EXCLUDEFROMCAPTURE = 0x11;
        [DllImport("user32.dll", SetLastError = true)] public static extern bool SetWindowDisplayAffinity(IntPtr hWnd, uint affinity);
        [DllImport("user32.dll", SetLastError = true)] public static extern bool GetWindowDisplayAffinity(IntPtr hWnd, out uint affinity);

        /* Print Screen as a hotkey of the exam window while an exam is open (WM_HOTKEY): an ordinary, visible feature */
        public const int WM_HOTKEY = 0x0312, VK_SNAPSHOT = 0x2C;
        public const uint MOD_ALT = 0x1, MOD_WIN = 0x8, MOD_NOREPEAT = 0x4000;
        [DllImport("user32.dll", SetLastError = true)] public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint modifiers, int vk);
        [DllImport("user32.dll", SetLastError = true)] public static extern bool UnregisterHotKey(IntPtr hWnd, int id);

        /* clipboard */
        public const int WM_CLIPBOARDUPDATE = 0x031D;
        [DllImport("user32.dll", SetLastError = true)] public static extern bool AddClipboardFormatListener(IntPtr hwnd);
        [DllImport("user32.dll", SetLastError = true)] public static extern bool RemoveClipboardFormatListener(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern uint GetClipboardSequenceNumber();
        [DllImport("user32.dll")] public static extern bool IsClipboardFormatAvailable(uint format);
        public const uint CF_BITMAP = 2, CF_DIB = 8, CF_DIBV5 = 17;

        /* the Windows version, for the reports (the app's manifest lists Windows 10, so this is the real version) */
        public static Version WindowsVersion() => Environment.OSVersion.Version;
    }
}
