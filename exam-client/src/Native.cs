using System;
using System.Runtime.InteropServices;
using System.Text;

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

        /* keyboard: a low-level hook only watches keys (it never blocks them) */
        public const int WH_KEYBOARD_LL = 13, WM_KEYDOWN = 0x0100, WM_SYSKEYDOWN = 0x0104;
        public delegate IntPtr HookProc(int nCode, IntPtr wParam, IntPtr lParam);
        [StructLayout(LayoutKind.Sequential)] public struct KBDLLHOOKSTRUCT { public uint vkCode, scanCode, flags, time; public IntPtr extra; }
        [DllImport("user32.dll", SetLastError = true)] public static extern IntPtr SetWindowsHookEx(int idHook, HookProc fn, IntPtr hMod, uint threadId);
        [DllImport("user32.dll")] public static extern bool UnhookWindowsHookEx(IntPtr hook);
        [DllImport("user32.dll")] public static extern IntPtr CallNextHookEx(IntPtr hook, int nCode, IntPtr wParam, IntPtr lParam);
        [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int vKey);
        [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr GetModuleHandle(string name);
        public const int VK_SNAPSHOT = 0x2C, VK_LWIN = 0x5B, VK_RWIN = 0x5C, VK_SHIFT = 0x10, VK_MENU = 0x12, VK_CONTROL = 0x11;

        /* clipboard */
        public const int WM_CLIPBOARDUPDATE = 0x031D;
        [DllImport("user32.dll", SetLastError = true)] public static extern bool AddClipboardFormatListener(IntPtr hwnd);
        [DllImport("user32.dll", SetLastError = true)] public static extern bool RemoveClipboardFormatListener(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern uint GetClipboardSequenceNumber();
        [DllImport("user32.dll")] public static extern bool IsClipboardFormatAvailable(uint format);
        public const uint CF_BITMAP = 2, CF_DIB = 8, CF_DIBV5 = 17;

        /* debuggers */
        [DllImport("kernel32.dll")] public static extern bool IsDebuggerPresent();
        [DllImport("kernel32.dll", SetLastError = true)] public static extern bool CheckRemoteDebuggerPresent(IntPtr hProcess, ref bool present);
        [DllImport("kernel32.dll")] public static extern IntPtr GetCurrentProcess();

        /* code signatures of loaded DLLs (WinVerifyTrust) */
        [DllImport("wintrust.dll", CharSet = CharSet.Unicode)] static extern int WinVerifyTrust(IntPtr hwnd, ref Guid action, IntPtr data);
        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
        struct WINTRUST_FILE_INFO { public uint cbStruct; public string pcwszFilePath; public IntPtr hFile; public IntPtr pgKnownSubject; }
        [StructLayout(LayoutKind.Sequential)]
        struct WINTRUST_DATA
        {
            public uint cbStruct; public IntPtr pPolicyCallbackData, pSIPClientData; public uint dwUIChoice, fdwRevocationChecks, dwUnionChoice;
            public IntPtr pFile; public uint dwStateAction; public IntPtr hWVTStateData; public IntPtr pwszURLReference; public uint dwProvFlags, dwUIContext; public IntPtr pSignatureSettings;
        }

        /* true when the file carries a valid code signature (embedded or from the system catalogues) */
        public static bool IsSigned(string path)
        {
            var action = new Guid("00AAC56B-CD44-11d0-8CC2-00C04FC295EE"); /* WINTRUST_ACTION_GENERIC_VERIFY_V2 */
            var file = new WINTRUST_FILE_INFO { cbStruct = (uint)Marshal.SizeOf(typeof(WINTRUST_FILE_INFO)), pcwszFilePath = path };
            var pFile = Marshal.AllocHGlobal(Marshal.SizeOf(file));
            Marshal.StructureToPtr(file, pFile, false);
            var data = new WINTRUST_DATA
            {
                cbStruct = (uint)Marshal.SizeOf(typeof(WINTRUST_DATA)), dwUIChoice = 2 /* none */, fdwRevocationChecks = 0, dwUnionChoice = 1 /* file */,
                pFile = pFile, dwStateAction = 0, dwProvFlags = 0x00000040 /* cache only, no network */ | 0x00001000 /* no URL retrieval */
            };
            var pData = Marshal.AllocHGlobal(Marshal.SizeOf(data));
            Marshal.StructureToPtr(data, pData, false);
            try { return WinVerifyTrust(new IntPtr(-1), ref action, pData) == 0; }
            catch (Exception) { return true; /* if Windows cannot check, never call it unsigned */ }
            finally { Marshal.DestroyStructure(pData, typeof(WINTRUST_DATA)); Marshal.FreeHGlobal(pData); Marshal.DestroyStructure(pFile, typeof(WINTRUST_FILE_INFO)); Marshal.FreeHGlobal(pFile); }
        }

        /* the Windows version, for the reports (Environment.OSVersion stops at 6.2 without a manifest entry) */
        [DllImport("ntdll.dll")] static extern int RtlGetVersion(ref OSVERSIONINFOEX v);
        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
        struct OSVERSIONINFOEX { public int size, major, minor, build, platform; [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 128)] public string csd; public ushort spMajor, spMinor, suite; public byte type, reserved; }
        public static Version WindowsVersion()
        {
            var v = new OSVERSIONINFOEX { size = Marshal.SizeOf(typeof(OSVERSIONINFOEX)) };
            try { if (RtlGetVersion(ref v) == 0) return new Version(v.major, v.minor, v.build); } catch (Exception) { }
            return Environment.OSVersion.Version;
        }

        [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
        [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder text, int max);
    }
}
