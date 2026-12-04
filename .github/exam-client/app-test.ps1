# The exam app's test on real Windows: drives ForlabExam.exe like a student, against the local test server
# (docs/session/dev/fake-api.mjs with the exam demo), and checks what a student sees and what the server records.
#   Run A (screenshots allowed, FORLAB_EXAM_UNPROTECTED=1): every screen, an English and an Arabic exam, the result window.
#   Run B (protected, as students get it): the exam window is black in a screen capture; Print Screen during the exam is
#   only a warning and the exam goes on; a real screenshot (two signals) is counted, the exam stops, and the timeout shows.
# Expects: the app built (exam-client/bin/Release/net48/ForlabExam.exe) and the test server on http://localhost:3999.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, System.Drawing, System.Windows.Forms
Add-Type @"
using System; using System.Runtime.InteropServices;
public static class Input {
  [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint flags, uint dx, uint dy, uint data, UIntPtr extra);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern IntPtr GetAncestor(IntPtr h, uint flags);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  // Brings the window that holds this control to the front, so a click lands on it.
  public static void Front(IntPtr control) { if (control != IntPtr.Zero) { keybd_event(0x12, 0, 0, UIntPtr.Zero); keybd_event(0x12, 0, 2, UIntPtr.Zero); SetForegroundWindow(GetAncestor(control, 2)); System.Threading.Thread.Sleep(150); } }
  public static void Tap(byte vk) { keybd_event(vk, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(60); keybd_event(vk, 0, 2, UIntPtr.Zero); }
  public static void Click(int x, int y) { SetCursorPos(x, y); System.Threading.Thread.Sleep(80); mouse_event(2, 0, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(60); mouse_event(4, 0, 0, 0, UIntPtr.Zero); }
}
"@
Add-Type @"
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Text;
// Finds a Windows Forms control by its Name (the app's ids: in-user, login-go, q-30 ...). UI Automation in Windows
// PowerShell reports these controls by their window handle instead, so ask each window for its name the way
// Microsoft's own tools do: the WM_GETCONTROLNAME message, with a buffer inside the app's own memory.
public static class WF {
  delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc cb, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumChildWindows(IntPtr parent, EnumProc cb, IntPtr l);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern uint RegisterWindowMessage(string s);
  [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  [DllImport("user32.dll", CharSet = CharSet.Unicode, EntryPoint = "SendMessageW")] static extern IntPtr SendText(IntPtr h, uint m, IntPtr w, string l);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("kernel32.dll")] static extern IntPtr OpenProcess(uint access, bool inherit, uint pid);
  [DllImport("kernel32.dll")] static extern IntPtr VirtualAllocEx(IntPtr p, IntPtr a, UIntPtr size, uint type, uint protect);
  [DllImport("kernel32.dll")] static extern bool VirtualFreeEx(IntPtr p, IntPtr a, UIntPtr size, uint type);
  [DllImport("kernel32.dll")] static extern bool ReadProcessMemory(IntPtr p, IntPtr a, byte[] buf, UIntPtr size, out UIntPtr read);
  [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
  static readonly uint WM_GETCONTROLNAME = RegisterWindowMessage("WM_GETCONTROLNAME");
  const int Chars = 256;

  // Every visible window of the process (top-level windows and all their children), with its control name.
  public static List<KeyValuePair<IntPtr, string>> All(int pid) {
    var list = new List<KeyValuePair<IntPtr, string>>();
    IntPtr proc = OpenProcess(0x0008 | 0x0010 | 0x0020 | 0x0400, false, (uint)pid);
    if (proc == IntPtr.Zero) return list;
    IntPtr buf = VirtualAllocEx(proc, IntPtr.Zero, (UIntPtr)(Chars * 2), 0x3000, 0x04);
    try {
      EnumProc add = (h, l) => { if (IsWindowVisible(h)) list.Add(new KeyValuePair<IntPtr, string>(h, NameOf(proc, buf, h))); return true; };
      EnumWindows((top, l) => {
        uint p; GetWindowThreadProcessId(top, out p);
        if (p == (uint)pid && IsWindowVisible(top)) { add(top, l); EnumChildWindows(top, add, IntPtr.Zero); }
        return true;
      }, IntPtr.Zero);
    } finally { VirtualFreeEx(proc, buf, UIntPtr.Zero, 0x8000); CloseHandle(proc); }
    return list;
  }
  public static IntPtr Find(int pid, string name) {
    foreach (var kv in All(pid)) if (kv.Value == name) return kv.Key;
    return IntPtr.Zero;
  }
  static string NameOf(IntPtr proc, IntPtr buf, IntPtr h) {
    if (buf == IntPtr.Zero) return "";
    long n = (long)SendMessage(h, WM_GETCONTROLNAME, (IntPtr)Chars, buf);
    if (n <= 1 || n > Chars) return "";
    var bytes = new byte[n * 2]; UIntPtr read;
    if (!ReadProcessMemory(proc, buf, bytes, (UIntPtr)bytes.Length, out read)) return "";
    return Encoding.Unicode.GetString(bytes).TrimEnd('\0');
  }
  public static void SetText(IntPtr h, string text) { SendText(h, 0x000C, IntPtr.Zero, text); }
  [DllImport("user32.dll", CharSet = CharSet.Unicode, EntryPoint = "SendMessageW")] static extern IntPtr SendGet(IntPtr h, uint m, IntPtr w, StringBuilder l);
  // The control's own text (WM_GETTEXT). UI Automation names a label with no text after the label next to it.
  public static string GetText(IntPtr h) { var sb = new StringBuilder(1024); SendGet(h, 0x000D, (IntPtr)sb.Capacity, sb); return sb.ToString(); }
}
"@
[Input]::SetProcessDPIAware() | Out-Null

$shots = Join-Path (Get-Location) 'app-shots'
New-Item -ItemType Directory -Force $shots | Out-Null
$fails = New-Object System.Collections.Generic.List[string]
function Check($cond, $what) { if ($cond) { Write-Host "ok: $what" } else { Write-Host "FAIL: $what"; $fails.Add($what) | Out-Null } }

$exe = (Resolve-Path 'exam-client/bin/Release/net48/ForlabExam.exe').Path
$api = 'http://127.0.0.1:3999'
$AE = [System.Windows.Automation.AutomationElement]
$TS = [System.Windows.Automation.TreeScope]

function Start-App([bool]$unprotected) {
  $psi = New-Object System.Diagnostics.ProcessStartInfo $exe
  $psi.UseShellExecute = $false
  $psi.EnvironmentVariables['FORLAB_EXAM_API'] = $api
  if ($unprotected) { $psi.EnvironmentVariables['FORLAB_EXAM_UNPROTECTED'] = '1' }
  elseif ($psi.EnvironmentVariables.ContainsKey('FORLAB_EXAM_UNPROTECTED')) { $psi.EnvironmentVariables.Remove('FORLAB_EXAM_UNPROTECTED') }
  return [System.Diagnostics.Process]::Start($psi)
}

function Windows-Of($procId) {
  $AE::RootElement.FindAll($TS::Children, (New-Object System.Windows.Automation.PropertyCondition($AE::ProcessIdProperty, [int]$procId)))
}
$script:lastSearchError = ''
function Wait-For($procId, $prop, $value, $sec) {
  $cond = New-Object System.Windows.Automation.PropertyCondition($prop, $value)
  $end = (Get-Date).AddSeconds($sec)
  while ((Get-Date) -lt $end) {
    try {
      foreach ($w in (Windows-Of $procId)) {
        $e = $w.FindFirst($TS::Subtree, $cond)
        if ($e -and -not $e.Current.IsOffscreen -and $e.Current.BoundingRectangle.Width -gt 0) { return $e }
      }
    } catch { $script:lastSearchError = $_.Exception.Message }
    Start-Sleep -Milliseconds 250
  }
  return $null
}
function Dump-Tree($procId) {
  Write-Host "  last search error: $script:lastSearchError"
  try { foreach ($kv in [WF]::All([int]$procId)) { Write-Host ("  control: '" + $kv.Value + "' handle=" + $kv.Key) } } catch { Write-Host "  control list failed: $($_.Exception.Message)" }
  try {
    $n = 0
    foreach ($w in (Windows-Of $procId)) {
      Write-Host ("  window: '" + $w.Current.Name + "' id='" + $w.Current.AutomationId + "'")
      foreach ($e in $w.FindAll($TS::Descendants, [System.Windows.Automation.Condition]::TrueCondition)) {
        if ($n++ -gt 80) { break }
        Write-Host ("    " + $e.Current.ControlType.ProgrammaticName + " id='" + $e.Current.AutomationId + "' name='" + $e.Current.Name + "' off=" + $e.Current.IsOffscreen)
      }
    }
  } catch { Write-Host "  tree dump failed: $($_.Exception.Message)" }
}
function Id($procId, $id, $sec = 15) {
  $end = (Get-Date).AddSeconds($sec)
  while ((Get-Date) -lt $end) {
    try {
      $h = [WF]::Find([int]$procId, $id)
      if ($h -ne [IntPtr]::Zero) {
        $e = $AE::FromHandle($h)
        if ($e -and -not $e.Current.IsOffscreen -and $e.Current.BoundingRectangle.Width -gt 0) { return $e }
      }
    } catch { $script:lastSearchError = $_.Exception.Message }
    Start-Sleep -Milliseconds 250
  }
  return $null
}
function Named($procId, $name, $sec = 15) { Wait-For $procId $AE::NameProperty $name $sec }
function Tap-On($el, $what) {
  if (-not $el) { Check $false "found $what"; throw "missing: $what" }
  [Input]::Front([IntPtr]$el.Current.NativeWindowHandle)
  $r = $el.Current.BoundingRectangle
  [Input]::Click([int]($r.X + $r.Width / 2), [int]($r.Y + $r.Height / 2))
  Start-Sleep -Milliseconds 700
}
function Type-In($el, $text) { [WF]::SetText([IntPtr]$el.Current.NativeWindowHandle, $text) }
function Shot($name) {
  $b = [System.Windows.Forms.SystemInformation]::VirtualScreen
  $bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.CopyFromScreen($b.Left, $b.Top, 0, 0, $bmp.Size)
  $g.Dispose()
  $bmp.Save((Join-Path $shots "$name.png"), [System.Drawing.Imaging.ImageFormat]::Png)
  return $bmp
}
function Black-Share($bmp, $rect) {
  $black = 0; $n = 0
  for ($y = [int]$rect.Y + 4; $y -lt [int]($rect.Y + $rect.Height - 4); $y += 7) {
    for ($x = [int]$rect.X + 4; $x -lt [int]($rect.X + $rect.Width - 4); $x += 7) {
      if ($x -lt 0 -or $y -lt 0 -or $x -ge $bmp.Width -or $y -ge $bmp.Height) { continue }  # a maximised window reaches past the screen
      $c = $bmp.GetPixel($x, $y); $n++
      if ($c.R -lt 16 -and $c.G -lt 16 -and $c.B -lt 16) { $black++ }
    }
  }
  if ($n -eq 0) { return 0 } else { return $black / $n }
}
function Sign-In($procId, $user) {
  $u = Id $procId 'in-user' 30
  Check ($u -ne $null) "the sign-in screen opens ($user)"
  if (-not $u) { Dump-Tree $procId; throw "no sign-in box" }
  Type-In $u $user
  Type-In (Id $procId 'in-pass') 'demo-pass-1'
  Tap-On (Id $procId 'login-go') 'Sign in'
  Start-Sleep -Seconds 2
  $m = Text-Of $procId 'login-msg'
  if ($m) { Write-Host "  sign-in message: $m" }
}
function Text-Of($procId, $id) { $e = Id $procId $id 5; if ($e) { return [WF]::GetText([IntPtr]$e.Current.NativeWindowHandle) } else { return '' } }

# ---------------------------------------------------------------- Run A: every screen, screenshots allowed
$p = Start-App $true
try {
  Start-Sleep -Seconds 3
  Shot 'a1-sign-in' | Out-Null
  Sign-In $p.Id 'demo_paid'
  $efc = Named $p.Id 'English for Computing' 20
  Check ($efc -ne $null) 'signed in: English for Computing is listed'
  Shot 'a2-subjects' | Out-Null
  Tap-On $efc 'English for Computing'
  $mid = Id $p.Id 'tier-midterm' 15
  if (-not $mid) { $mid = Named $p.Id 'Midterm exam' 5 }
  Check ($mid -ne $null) 'the exam choice shows the Midterm exam'
  Check ((Id $p.Id 'unit-1' 3) -ne $null) 'the exam choice shows unit 1'
  Tap-On $mid 'Midterm exam'
  Shot 'a3-choose' | Out-Null
  Tap-On (Id $p.Id 'confirm') 'confirm'
  $c1 = Id $p.Id 'choice-1' 20
  Check ($c1 -ne $null) 'the exam opens with its choices'
  Check ((Text-Of $p.Id 'qnum') -eq 'Question 1 of 30') ('the first of 30 questions: ' + (Text-Of $p.Id 'qnum'))
  Tap-On $c1 'choice 1'
  Shot 'a4-exam' | Out-Null
  Tap-On (Id $p.Id 'next') 'Next question'
  Check ((Text-Of $p.Id 'qnum') -eq 'Question 2 of 30') 'Next question goes to question 2'
  Tap-On (Id $p.Id 'mark') 'Mark this question'
  Tap-On (Id $p.Id 'to-report') 'Exam report'
  Check ((Id $p.Id 'q-30' 10) -ne $null) 'the exam report lists questions 1 to 30'
  Check ((Text-Of $p.Id 'u-1') -eq '') 'question 1 is answered (no U)'
  Check ((Text-Of $p.Id 'u-2') -eq 'U') 'question 2 is unanswered (U)'
  Shot 'a5-report' | Out-Null
  Tap-On (Id $p.Id 'end-exam') 'End exam'
  $yes = Id $p.Id 'end-yes' 10
  Check ($yes -ne $null) 'End exam asks "Are you sure"'
  Shot 'a6-are-you-sure' | Out-Null
  Tap-On $yes 'Yes'
  $res = Id $p.Id 'res-h' 15
  Check ($res -ne $null -and $res.Current.Name -eq 'نتيجتك هي:') 'the result window shows "نتيجتك هي:"'
  Check ((Text-Of $p.Id 'res-total') -eq '30') ('the result is out of 30: ' + (Text-Of $p.Id 'res-score') + ' / ' + (Text-Of $p.Id 'res-total'))
  Check ((Id $p.Id 'main' 2) -eq $null) 'the exam window closed behind the result'
  Shot 'a7-result' | Out-Null
  Tap-On (Id $p.Id 'ended-ok') 'Ok'
  $nc = Named $p.Id 'الثقافة الوطنية' 15
  Check ($nc -ne $null) 'Ok goes back to the subjects, still signed in'
  Tap-On $nc 'National Culture'
  Tap-On (Id $p.Id 'unit-4' 15) 'unit 4'
  Tap-On (Id $p.Id 'confirm') 'confirm'
  Check ((Id $p.Id 'choice-1' 20) -ne $null) 'the Arabic exam opens'
  Shot 'a8-exam-arabic' | Out-Null
  Tap-On (Id $p.Id 'to-report') 'Exam report'
  Tap-On (Id $p.Id 'end-exam' 10) 'End exam'
  Tap-On (Id $p.Id 'end-yes' 10) 'Yes'
  Tap-On (Id $p.Id 'ended-ok' 15) 'Ok'
  Check ((Named $p.Id 'English for Computing' 15) -ne $null) 'back at the subjects after the Arabic exam'
} catch { Check $false ("run A stopped: " + $_.Exception.Message); Shot 'a-error' | Out-Null }
finally { if (-not $p.HasExited) { $p.Kill() }; Start-Sleep -Seconds 1 }

# ---------------------------------------------------------------- Run B: protected, as students get it
$p = Start-App $false
try {
  Start-Sleep -Seconds 3
  Sign-In $p.Id 'demo_one'
  $first = Named $p.Id 'English for Computing' 20
  Check ($first -ne $null) 'protected run: signed in and English for Computing is listed'
  Tap-On $first 'English for Computing'
  $u1 = Id $p.Id 'unit-1' 15
  Tap-On $u1 'unit 1'
  Tap-On (Id $p.Id 'confirm') 'confirm'
  Check ((Id $p.Id 'choice-1' 20) -ne $null) 'protected run: the exam opens'
  Start-Sleep -Seconds 2
  $main = Id $p.Id 'main' 5
  $bmp = Shot 'b1-exam-captured'
  $share = Black-Share $bmp $main.Current.BoundingRectangle
  Check ($share -ge 0.97) ('a screen capture of the exam window is black: ' + [math]::Round($share * 100, 1) + '% black')

  # 1. Print Screen during the exam (it may be an accident): a warning, and the exam goes on.
  [System.Windows.Forms.Clipboard]::Clear()
  [Input]::Tap(0x2C)
  $warn = Id $p.Id 'alert-ok' 12
  if ($warn) {
    # the app held the key, so Windows made no picture
    $wtext = ''
    try { foreach ($kv in [WF]::All([int]$p.Id)) { $t = [WF]::GetText($kv.Key); if ($t -like '*warning only*') { $wtext = $t } } } catch { }
    Check ($wtext -ne '') ('Print Screen shows a warning: ' + $wtext)
    Check (-not [System.Windows.Forms.Clipboard]::ContainsImage()) 'Print Screen made no picture'
    Tap-On $warn 'OK'
    $inc = Invoke-RestMethod "$api/debug/exams/incidents"
    $first = @($inc | Where-Object { $_.username -eq 'demo_one' }) | Select-Object -Last 1
    Check ($first -and $first.status -eq 'warned') ('the server recorded a warning, not a violation: ' + ($first | ConvertTo-Json -Depth 4 -Compress))
  } else {
    # Windows itself holds Print Screen here (it opens the Snipping Tool); a student closes it with Esc
    [Input]::Tap(0x1B); Start-Sleep -Seconds 6
    $inc = Invoke-RestMethod "$api/debug/exams/incidents"
    $counted = @($inc | Where-Object { $_.username -eq 'demo_one' -and $_.status -eq 'counted' })
    Check ($counted.Count -eq 0) 'Print Screen, then Esc in the Snipping Tool: nothing counted'
    Write-Host '  (on this Windows, Print Screen belongs to the Snipping Tool, so the app could not hold it)'
  }
  Check ((Id $p.Id 'choice-1' 10) -ne $null) 'after Print Screen, the exam goes on'
  Shot 'b2-after-print-screen' | Out-Null

  # 2. a real screenshot (a picture on the clipboard and a new picture file): counted, and the exam stops
  $pic = New-Object System.Drawing.Bitmap 64, 64
  [System.Windows.Forms.Clipboard]::SetImage($pic)
  $pic.Save((Join-Path ([Environment]::GetFolderPath('MyPictures')) ('Screenshot ' + (Get-Date -Format 'HHmmss') + '.png')), [System.Drawing.Imaging.ImageFormat]::Png)
  $res = Id $p.Id 'res-note' 25
  $note = if ($res) { [WF]::GetText([IntPtr]$res.Current.NativeWindowHandle) } else { 'no result window' }
  Check ($res -ne $null -and $note -like '*violation*') ('a screenshot stops the exam: ' + $note)
  $inc = Invoke-RestMethod "$api/debug/exams/incidents"
  $last = @($inc | Where-Object { $_.username -eq 'demo_one' }) | Select-Object -Last 1
  Check ($last -and $last.category -eq 'screenshot' -and $last.status -eq 'counted') ('the server counted a screenshot violation: ' + ($last | ConvertTo-Json -Depth 4 -Compress))
  Check ($last -and @($last.accepted).Count -ge 2) ('verified by two signals: ' + (@($last.accepted) -join ', '))
  $okBtn = Id $p.Id 'ended-ok' 5
  if ($okBtn) { Tap-On $okBtn 'Ok' }
  Start-Sleep -Seconds 1
  Shot 'b3-after-ok' | Out-Null
  # The test server is in test mode, where a 2-minute timeout lasts 2 seconds: the notice shows only while it lasts.
  # While the timeout lasts, Ok signs out and the sign-in screen shows it; once it is over, Ok returns to the subjects.
  $sanction = Id $p.Id 'sanction' 6
  if ($sanction) { Check $true 'after Ok, the sign-in screen shows the timeout' }
  else {
    $subjects = Id $p.Id 'subject-list' 10
    $over = -not ($last -and $last.penalty -and ([double]$last.penalty.until -gt [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()))
    Check ($subjects -ne $null -and $over) 'after Ok, the 2-second test timeout was over, so the app went back to the subjects'
  }
} catch { Check $false ("run B stopped: " + $_.Exception.Message); Shot 'b-error' | Out-Null }
finally { if (-not $p.HasExited) { $p.Kill() } }

Write-Host ''
if ($fails.Count -gt 0) { Write-Host "$($fails.Count) checks failed."; exit 1 }
Write-Host 'All exam app checks passed.'
