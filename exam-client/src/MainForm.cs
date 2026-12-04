using System;
using System.Collections.Generic;
using System.Drawing;
using System.Linq;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Forlab.Exam
{
    /* The main window and its five screens, as in the owner's mockups and the browser preview:
       1 sign in, 2 available subjects, 3 choose a unit or an exam, 4 the exam, 5 the exam report.
       After the exam the window closes and the result window shows the score; Ok brings this window back. */
    sealed class MainForm : Form
    {
        readonly Api api = new Api();
        readonly Guard guard;
        Dictionary<string, object> me, subject, session, current;
        string sessionKey;
        int n = 1;
        long clockAt;
        double remainingAtClock;
        Dictionary<string, object> choice;
        bool finishing, ending;

        readonly Panel sLogin = Screen(), sSubjects = Screen(), sMode = Screen(), sExam = Screen(), sReport = Screen();
        readonly System.Windows.Forms.Timer clock = new System.Windows.Forms.Timer { Interval = 1000 };
        readonly System.Windows.Forms.Timer heartbeat = new System.Windows.Forms.Timer { Interval = 20000 };
        readonly System.Windows.Forms.Timer outbox = new System.Windows.Forms.Timer { Interval = 30000 };

        public MainForm()
        {
            Text = "Forlab exam";
            Name = "main";
            Icon = App.Icon;
            Font = Ui.Font(13);
            BackColor = Ui.Win;
            AutoScaleMode = AutoScaleMode.None;
            StartPosition = FormStartPosition.CenterScreen;
            MinimumSize = new Size(Ui.D(820), Ui.D(580));
            Size = new Size(Ui.D(1100), Ui.D(760));
            WindowState = FormWindowState.Maximized;
            KeyPreview = true;
            Controls.AddRange(new Control[] { sLogin, sSubjects, sMode, sExam, sReport });
            BuildLogin();
            BuildSubjects();
            BuildMode();
            BuildExam();
            BuildReport();
            Show(sLogin);
            guard = new Guard(this, OnGuardReport);
            clock.Tick += async (s, e) => await ClockTick();
            heartbeat.Tick += async (s, e) => await Heartbeat();
            outbox.Tick += async (s, e) => await FlushOutbox();
            Shown += (s, e) => inUser.Focus();
        }

        static Panel Screen() => new Panel { Dock = DockStyle.Fill, BackColor = Ui.Win, Visible = false };

        void Show(Panel screen)
        {
            foreach (var p in new[] { sLogin, sSubjects, sMode, sExam, sReport }) p.Visible = p == screen;
            screen.PerformLayout();
        }

        protected override void OnHandleCreated(EventArgs e)
        {
            base.OnHandleCreated(e);
            Protection.Protect(this);
            Native.AddClipboardFormatListener(Handle);
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == Native.WM_CLIPBOARDUPDATE && guard != null) guard.ClipboardChanged();
            if (m.Msg == Native.WM_HOTKEY && guard != null) guard.HotKey(m.WParam.ToInt32());
            base.WndProc(ref m);
        }

        protected override void OnFormClosing(FormClosingEventArgs e)
        {
            /* closing the window during an exam asks the same question as "End exam" */
            if (session != null && e.CloseReason == CloseReason.UserClosing)
            {
                e.Cancel = true;
                AskEnd();
                return;
            }
            Native.RemoveClipboardFormatListener(Handle);
            guard.Dispose();
            Protection.HideCurtains();
            base.OnFormClosing(e);
        }

        /* ================================================================== the top line of a screen */
        sealed class TopLine
        {
            public readonly Label Left = Ui.Text("", 13, true), Center = Ui.Text("", 13, true), Right = Ui.Text("", 13, true);
            public TopLine(Panel p) { Left.Name = "top-left"; Center.Name = "top-subject"; Right.Name = "top-user"; p.Controls.AddRange(new Control[] { Left, Center, Right }); }
            public int Place(Panel p)
            {
                var y = Ui.D(12);
                Left.Location = new Point(Ui.D(18), y);
                Center.Location = new Point((p.ClientSize.Width - Center.Width) / 2, y);
                Right.Location = new Point(p.ClientSize.Width - Ui.D(18) - Right.Width, y);
                return y + Ui.D(24) + Ui.D(10);
            }
        }

        /* ================================================================== Screen 1: sign in */
        readonly Panel card = new Panel { BackColor = Ui.Win, Name = "login" };
        readonly FramePanel sanctionBox = new FramePanel { Line = 1, LineColor = Ui.Red, BackColor = Color.White, Visible = false, Name = "sanction" };
        readonly Label sanctionHead = Ui.Text("", 13, true, Ui.Red), sanctionText = Ui.Text("", 13);
        readonly TextBox inUser = new TextBox { MaxLength = 24, Name = "in-user", AccessibleName = "Username" };
        readonly TextBox inPass = new TextBox { MaxLength = 128, UseSystemPasswordChar = true, Name = "in-pass", AccessibleName = "Password" };
        readonly Label loginMsg = new Label { ForeColor = Ui.Red, AutoSize = false, Name = "login-msg", UseMnemonic = false };
        readonly FlatButton loginGo = new FlatButton("Sign in") { Primary = true, Name = "login-go" };
        readonly System.Windows.Forms.Timer sanctionTimer = new System.Windows.Forms.Timer { Interval = 1000 };
        long sanctionUntil;

        void BuildLogin()
        {
            var lu = Ui.Text("Username", 13); var lp = Ui.Text("Password", 13);
            inUser.Font = inPass.Font = Ui.Font(13);
            loginMsg.Font = Ui.Font(13);
            sanctionBox.Controls.AddRange(new Control[] { sanctionHead, sanctionText });
            card.Controls.AddRange(new Control[] { sanctionBox, lu, inUser, lp, inPass, loginMsg, loginGo });
            sLogin.Controls.Add(card);
            card.Paint += (s, e) =>
            {
                var g = e.Graphics;
                using (var white = new SolidBrush(Color.White)) g.FillRectangle(white, 0, 0, card.Width, Ui.D(30));
                g.DrawIcon(new Icon(App.Icon, Ui.D(16), Ui.D(16)), new Rectangle(Ui.D(8), Ui.D(7), Ui.D(16), Ui.D(16)));
                TextRenderer.DrawText(g, "Sign in to Forlab", Ui.Font(12), new Point(Ui.D(32), Ui.D(8)), Color.Black);
                Ui.Border(g, new Rectangle(0, 0, card.Width, card.Height), Ui.DialogLine, 1);
            };
            card.Layout += (s, e) =>
            {
                var x = Ui.D(16); var w = card.Width - Ui.D(32); var y = Ui.D(30) + Ui.D(16);
                if (sanctionBox.Visible)
                {
                    sanctionHead.Location = new Point(Ui.D(10), Ui.D(9));
                    sanctionText.Location = new Point(Ui.D(10), Ui.D(9) + sanctionHead.Height + Ui.D(2));
                    sanctionText.MaximumSize = new Size(w - Ui.D(20), 0);
                    var h = Ui.D(18) + sanctionHead.Height + Ui.D(2) + sanctionText.Height;
                    sanctionBox.SetBounds(x, y, w, h);
                    y += h + Ui.D(8);
                }
                var lw = Ui.D(86); var th = inUser.PreferredHeight;
                lu.Location = new Point(x, y + (th - lu.Height) / 2); inUser.SetBounds(x + lw + Ui.D(8), y, w - lw - Ui.D(8), th); y += th + Ui.D(8);
                lp.Location = new Point(x, y + (th - lp.Height) / 2); inPass.SetBounds(x + lw + Ui.D(8), y, w - lw - Ui.D(8), th); y += th + Ui.D(8);
                loginMsg.SetBounds(x, y, w, Ui.D(36)); y += Ui.D(36) + Ui.D(4);
                loginGo.SetBounds(card.Width - Ui.D(16) - Ui.D(80), y, Ui.D(80), Ui.D(26)); y += Ui.D(26) + Ui.D(14);
                if (card.Height != y) { card.Height = y; sLogin.PerformLayout(); }
            };
            sLogin.Layout += (s, e) =>
            {
                card.Width = Ui.D(360);
                card.Location = new Point((sLogin.ClientSize.Width - card.Width) / 2, Math.Max(Ui.D(10), (sLogin.ClientSize.Height - card.Height) / 2));
            };
            sLogin.Resize += (s, e) => sLogin.PerformLayout();
            card.Height = Ui.D(220);
            loginGo.Click += async (s, e) => await SignIn();
            inUser.KeyDown += (s, e) => { if (e.KeyCode == Keys.Enter) { e.SuppressKeyPress = true; inPass.Focus(); } };
            inPass.KeyDown += async (s, e) => { if (e.KeyCode == Keys.Enter) { e.SuppressKeyPress = true; await SignIn(); } };
            sanctionTimer.Tick += (s, e) => PaintSanction();
        }

        /* the timeout or ban notice on the sign-in screen; true when the student may not sit exams now */
        bool ShowSanction(Dictionary<string, object> standing)
        {
            sanctionTimer.Stop();
            var ban = J.Obj(standing, "ban");
            var timeout = J.Obj(standing, "timeout");
            if (ban == null && timeout == null) { sanctionBox.Visible = false; card.PerformLayout(); return false; }
            sanctionBox.Visible = true;
            if (ban != null)
            {
                sanctionHead.Text = "Your exam access is suspended.";
                sanctionText.Text = "Contact Forlab if you think this is a mistake.";
            }
            else
            {
                sanctionUntil = Api.LocalNow() + (long)J.Num(timeout, "remainingMs");
                PaintSanction();
                sanctionTimer.Start();
            }
            card.PerformLayout();
            return true;
        }

        void PaintSanction()
        {
            var ms = sanctionUntil - Api.LocalNow();
            if (ms <= 0) { sanctionTimer.Stop(); sanctionHead.Text = "The timeout is over."; sanctionText.Text = "Sign in again to continue."; }
            else { sanctionHead.Text = "You are in a timeout."; sanctionText.Text = "You can take exams again in " + TimeLeft(ms) + "."; }
            card.PerformLayout();
        }

        static string TimeLeft(long ms)
        {
            if (ms < 60000) return (long)Math.Ceiling(ms / 1000.0) + " s";
            var m = (long)Math.Ceiling(ms / 60000.0);
            if (m < 60) return m + " min";
            var h = m / 60;
            return h < 48 ? h + " h " + (m % 60) + " min" : Math.Round(h / 24.0) + " days";
        }

        async Task SignIn()
        {
            if (!loginGo.Enabled) return;
            loginMsg.Text = "";
            var user = inUser.Text.Trim();
            if (user.Length == 0 || inPass.Text.Length == 0) { loginMsg.Text = "Enter your username and password."; return; }
            loginGo.Enabled = false;
            try
            {
                var r = await api.Call("POST", "/api/account/login", Api.Body("username", user, "password", inPass.Text));
                api.Token = J.Str(r, "token");
                me = await api.Call("GET", "/api/exam/me");
                api.SyncClock(J.Num(me, "serverTime"));
                api.Username = J.Str(me, "username");
                if (ShowSanction(J.Obj(me, "standing"))) { api.Token = null; return; }
                inPass.Text = "";
                await FlushOutbox();
                outbox.Start();
                var active = J.Str(me, "activeSession");
                if (active != null) { await Resume(active); return; }
                RenderSubjects();
                Show(sSubjects);
            }
            catch (ApiError e)
            {
                api.Token = null;
                if (J.Obj(e.Body, "standing") != null) ShowSanction(J.Obj(e.Body, "standing"));
                loginMsg.Text = e.Message;
            }
            finally { loginGo.Enabled = true; }
        }

        void SignOut(Dictionary<string, object> standing = null)
        {
            guard.Stop();
            EndExamMode();
            api.Token = null; api.Username = null; me = null; session = null; subject = null; current = null; sessionKey = null;
            outbox.Stop();
            Show(sLogin);
            ShowSanction(standing);
            inUser.Focus();
        }

        /* ================================================================== Screen 2: available subjects */
        readonly FramePanel subjectList = new FramePanel { Line = 1, LineColor = Ui.Panel, AutoScroll = true, Name = "subject-list" };

        void BuildSubjects()
        {
            var t = new TopLine(sSubjects);
            t.Left.Text = "Forlab exam portal";
            sSubjects.Tag = t;
            sSubjects.Controls.Add(subjectList);
            sSubjects.Layout += (s, e) =>
            {
                var y = t.Place(sSubjects) + Ui.D(6);
                var w = Math.Min(Ui.D(380), sSubjects.ClientSize.Width - Ui.D(36));
                var h = Math.Min(Ui.D(440), sSubjects.ClientSize.Height - y - Ui.D(14));
                subjectList.SetBounds((sSubjects.ClientSize.Width - w) / 2, y, w, h);
                var yy = Ui.D(8);
                foreach (Control c in subjectList.Controls)
                {
                    if (c is Label) { c.Location = new Point(Ui.D(8), yy); yy += c.Height + Ui.D(8); }
                    else { c.SetBounds(Ui.D(8), yy, w - Ui.D(16) - (subjectList.VerticalScroll.Visible ? SystemInformation.VerticalScrollBarWidth : 0), Ui.D(34)); yy += Ui.D(34) + Ui.D(8); }
                }
            };
            sSubjects.Resize += (s, e) => sSubjects.PerformLayout();
        }

        void SetUser() { foreach (var p in new[] { sSubjects, sMode, sExam, sReport }) if (p.Tag is TopLine t) t.Right.Text = J.Str(me, "username") ?? ""; }

        void RenderSubjects()
        {
            SetUser();
            subjectList.Controls.Clear();
            subjectList.Controls.Add(Ui.Text("Available subjects", 13, true));
            var list = J.Arr(me, "subjects");
            foreach (var o in list)
            {
                var id = J.Str(o, "id");
                var b = new FlatButton(J.Str(o, "name")) { Line = 2, LineColor = Color.Black, Align = HorizontalAlignment.Left, RightToLeft = J.Str(o, "dir") == "rtl" ? RightToLeft.Yes : RightToLeft.No };
                b.Click += async (s, e) => await OpenSubject(id);
                subjectList.Controls.Add(b);
            }
            if (list.Count == 0) subjectList.Controls.Add(Ui.Text("You are not registered for any subject with exams.", 13, false, Ui.Muted));
            sSubjects.PerformLayout();
        }

        /* ================================================================== Screen 3: choose a unit or an exam */
        readonly FramePanel modes = new FramePanel { Name = "modes" };
        readonly Label modeErr = new Label { ForeColor = Ui.Red, AutoSize = false, TextAlign = ContentAlignment.MiddleCenter, Name = "mode-err", UseMnemonic = false };
        readonly FlatButton confirm = new FlatButton("تأكيد") { Primary = true, Name = "confirm", Enabled = false };

        void BuildMode()
        {
            var t = new TopLine(sMode);
            t.Left.Text = "Forlab exam portal";
            sMode.Tag = t;
            modeErr.Font = Ui.Font(13);
            sMode.Controls.AddRange(new Control[] { modes, modeErr, confirm });
            sMode.Layout += (s, e) =>
            {
                var y = t.Place(sMode);
                var W = sMode.ClientSize.Width - Ui.D(36);
                var bottomNeed = Ui.D(20) + Ui.D(8) + Ui.D(32) + Ui.D(14);
                var h = Math.Min(Ui.D(420), sMode.ClientSize.Height - y - bottomNeed);
                modes.SetBounds(Ui.D(18), y, W, h);
                modeErr.SetBounds(Ui.D(18), y + h, W, Ui.D(20));
                var cw = Math.Min(Ui.D(320), (int)(W * 0.8));
                confirm.SetBounds((sMode.ClientSize.Width - cw) / 2, y + h + Ui.D(20) + Ui.D(8), cw, Ui.D(32));
                LayoutModes();
            };
            sMode.Resize += (s, e) => sMode.PerformLayout();
            confirm.Click += async (s, e) => await StartExam();
        }

        void LayoutModes()
        {
            var x = Ui.D(10); var w = modes.ClientSize.Width - Ui.D(20);
            var rows = modes.Controls.Cast<Control>().ToList();
            /* the unit row wraps its squares */
            var heights = rows.Select((c) => c is FramePanel fp ? LayoutUnitRow(fp, w) : Ui.D(42)).ToList();
            var total = heights.Sum() + Ui.D(12) * Math.Max(0, rows.Count - 1);
            var y = Math.Max(Ui.D(18), (modes.ClientSize.Height - total) / 2);
            for (var i = 0; i < rows.Count; i++) { rows[i].SetBounds(x, y, w, heights[i]); y += heights[i] + Ui.D(12); }
        }

        int LayoutUnitRow(FramePanel row, int w)
        {
            var x = Ui.D(12); var y = Ui.D(8); var lineH = Ui.D(26);
            foreach (Control c in row.Controls)
            {
                var cw = c is Label ? c.Width : Ui.D(28);
                if (x + cw > w - Ui.D(12) && x > Ui.D(12)) { x = Ui.D(12); y += lineH + Ui.D(8); }
                if (c is Label) c.Location = new Point(x, y + (lineH - c.Height) / 2); else c.SetBounds(x, y, cw, lineH);
                x += cw + Ui.D(16);
            }
            return y + lineH + Ui.D(8);
        }

        async Task OpenSubject(string id)
        {
            try { subject = await api.Call("GET", "/api/exam/subjects/" + Uri.EscapeDataString(id)); }
            catch (ApiError e) { if (await AuthLost(e)) return; Say(e.Message); return; }
            choice = null;
            confirm.Enabled = false;
            modeErr.Text = "";
            modes.Controls.Clear();
            var rtl = J.Str(subject, "dir") == "rtl" ? RightToLeft.Yes : RightToLeft.No;
            var unitRow = new FramePanel { Name = "units" };
            unitRow.Controls.Add(Ui.Text("Chapter/Unit:", 13));
            var all = new List<FlatButton>();
            foreach (var u in J.Arr(subject, "units"))
            {
                var unitId = J.Str(u, "id");
                var b = new FlatButton(J.Number(J.Num(u, "number")), 14) { Name = "unit-" + J.Number(J.Num(u, "number")) };
                b.Click += (s, e) => Pick(Api.Body("unitId", unitId), b, all);
                all.Add(b);
                unitRow.Controls.Add(b);
            }
            if (J.Arr(subject, "units").Count > 0) modes.Controls.Add(unitRow);
            foreach (var t in J.Arr(subject, "tiers"))
            {
                var key = J.Str(t, "key");
                var b = new FlatButton(J.Str(t, "label")) { Line = 2, LineColor = Color.Black, Align = HorizontalAlignment.Left, RightToLeft = HasArabic(J.Str(t, "label")) ? RightToLeft.Yes : RightToLeft.No, Name = "tier-" + key };
                b.Click += (s, e) => Pick(Api.Body("tierKey", key), b, all);
                all.Add(b);
                modes.Controls.Add(b);
            }
            foreach (var p in new[] { sMode, sExam, sReport }) if (p.Tag is TopLine tl) tl.Center.Text = p == sMode ? "" : J.Str(subject, "name");
            _ = rtl;
            Show(sMode);
        }

        static bool HasArabic(string s) => s != null && s.Any((c) => c >= '؀' && c <= 'ۿ');

        void Pick(Dictionary<string, object> c, FlatButton b, List<FlatButton> all)
        {
            choice = c;
            foreach (var x in all) x.Toggled = x == b;
            confirm.Enabled = true;
            modeErr.Text = "";
        }

        async Task StartExam()
        {
            if (choice == null) return;
            confirm.Enabled = false;
            try
            {
                var body = Api.Body("subjectId", J.Str(subject, "id"));
                foreach (var kv in choice) body[kv.Key] = kv.Value;
                var s = await api.Call("POST", "/api/exam/sessions", body);
                sessionKey = J.Str(s, "key");
                if (sessionKey != null) Store.SaveKey(J.Str(s, "id"), sessionKey, api.Username);
                StartSession(s);
            }
            catch (ApiError e)
            {
                if (e.Status == 409 && J.Str(e.Body, "sessionId") != null) { await Resume(J.Str(e.Body, "sessionId")); return; }
                if (J.Obj(e.Body, "standing") != null) { Say(e.Message); SignOut(J.Obj(e.Body, "standing")); return; }
                if (await AuthLost(e)) return;
                modeErr.Text = e.Message;
                confirm.Enabled = true;
            }
        }

        /* ================================================================== Screen 4: the exam */
        readonly FramePanel qbox = new FramePanel { StartBar = true, AutoScroll = true, Name = "qbox" };
        readonly Label qnum = new Label { AutoSize = true, ForeColor = Ui.Muted, Name = "qnum", UseMnemonic = false };
        readonly Label qtext = new Label { AutoSize = false, Name = "qtext", UseMnemonic = false };
        readonly Panel choices = new Panel { AutoScroll = true, BackColor = Ui.Win, Name = "choices" };
        readonly TimerBox timer4 = new TimerBox();
        readonly FramePanel nav = new FramePanel { LineColor = Ui.Panel, BottomExtra = 4, Name = "nav" };
        readonly FlatButton mark = new FlatButton("Mark this question", 13, true) { Name = "mark" };
        readonly FlatButton prev = new FlatButton("Previous question") { Name = "prev" };
        readonly FlatButton next = new FlatButton("Next question") { Name = "next" };
        readonly FlatButton toReport = new FlatButton("Exam report") { Name = "to-report" };

        void BuildExam()
        {
            var t = new TopLine(sExam);
            sExam.Tag = t;
            qnum.Font = Ui.Font(11);
            qtext.Font = Ui.Font(15);
            qbox.Controls.AddRange(new Control[] { qnum, qtext });
            nav.Controls.AddRange(new Control[] { mark, prev, next, toReport });
            sExam.Controls.AddRange(new Control[] { qbox, choices, timer4, nav });
            sExam.Layout += (s, e) =>
            {
                var y = t.Place(sExam);
                var W = sExam.ClientSize.Width - Ui.D(36);
                var navH = Ui.D(8) + Ui.D(30) + Ui.D(8) + Ui.D(30) + Ui.D(8) + Ui.D(6);
                var bottomY = sExam.ClientSize.Height - Ui.D(14) - navH;
                var mainH = bottomY - Ui.D(14) - y;
                var half = (W - Ui.D(18)) / 2;
                var rtl = J.Str(session, "dir") == "rtl";
                var qx = rtl ? Ui.D(18) + half + Ui.D(18) : Ui.D(18);
                var cx = rtl ? Ui.D(18) : Ui.D(18) + half + Ui.D(18);
                qbox.SetBounds(qx, y, half, mainH);
                qbox.StartBarOnRight = rtl;
                choices.SetBounds(cx, y, half, mainH);
                LayoutQuestion();
                LayoutChoices();
                var bw = (W - Ui.D(22)) / 2;
                timer4.SetBounds(Ui.D(18), bottomY, bw, navH);
                nav.SetBounds(Ui.D(18) + bw + Ui.D(22), bottomY, bw, navH);
                var bh = Ui.D(30); var gx = Ui.D(10); var gy = Ui.D(8);
                /* at least 130 px, like the preview, and wide enough for the longest label, if three still fit */
                var b = Ui.D(130);
                foreach (var nb in new[] { mark, prev, next, toReport }) b = Math.Max(b, TextRenderer.MeasureText(nb.Text, nb.Font).Width + Ui.D(24));
                b = Math.Min(b, (bw - Ui.D(20) - gx * 2) / 3);
                mark.SetBounds(Ui.D(8) + Ui.D(2), Ui.D(8) + Ui.D(2), b, bh);
                prev.SetBounds(mark.Right + gx, mark.Top, b, bh);
                next.SetBounds(prev.Right + gx, mark.Top, b, bh);
                toReport.SetBounds(mark.Left, mark.Bottom + gy, b, bh);
            };
            sExam.Resize += (s, e) => sExam.PerformLayout();
            mark.Click += async (s, e) => await Mark();
            prev.Click += async (s, e) => { if (n > 1) await LoadQuestion(n - 1); };
            next.Click += async (s, e) => { if (current != null && n < (int)J.Num(current, "count")) await LoadQuestion(n + 1); };
            toReport.Click += async (s, e) => await OpenReport();
        }

        void LayoutQuestion()
        {
            var rtl = J.Str(current, "dir") == "rtl";
            var pad = Ui.D(24); var start = Ui.D(32);
            var w = qbox.ClientSize.Width - pad - start;
            var x = rtl ? pad : start;
            qnum.Location = new Point(rtl ? qbox.ClientSize.Width - start - qnum.Width : x, Ui.D(20));
            var size = TextRenderer.MeasureText(qtext.Text, qtext.Font, new Size(w, 100000), TextFormatFlags.WordBreak | (rtl ? TextFormatFlags.RightToLeft : 0));
            qtext.SetBounds(x, qnum.Bottom + Ui.D(12), w, size.Height + Ui.D(6));
        }

        void LayoutChoices()
        {
            var tiles = choices.Controls.Cast<Control>().ToList();
            if (tiles.Count == 0) return;
            var gap = Ui.D(10);
            var h = (choices.ClientSize.Height - gap * (tiles.Count - 1)) / tiles.Count;
            h = Math.Max(Ui.D(62), Math.Min(Ui.D(110), h));
            var w = choices.ClientSize.Width - (tiles.Count * (h + gap) - gap > choices.ClientSize.Height ? SystemInformation.VerticalScrollBarWidth : 0);
            var y = 0;
            foreach (var c in tiles) { c.SetBounds(0, y, w, h); y += h + gap; }
        }

        void StartSession(Dictionary<string, object> s)
        {
            session = s;
            n = 1;
            foreach (var p in new[] { sExam, sReport }) if (p.Tag is TopLine tl) { tl.Center.Text = J.Str(s, "subjectName"); tl.Center.RightToLeft = J.Str(s, "dir") == "rtl" ? RightToLeft.Yes : RightToLeft.No; }
            SyncClock(J.Num(s, "remainingMs"));
            BeginExamMode();
            _ = LoadQuestion(1);
        }

        /* during an exam: protected, a black curtain behind, the guard watching */
        void BeginExamMode()
        {
            Protection.ShowCurtains(this);
            guard.Start(Handle);
            clock.Start();
            heartbeat.Start();
        }

        void EndExamMode()
        {
            clock.Stop();
            heartbeat.Stop();
            guard.Stop();
            Protection.HideCurtains();
        }

        async Task LoadQuestion(int k)
        {
            if (session == null) return;
            try
            {
                var q = await api.Call("GET", "/api/exam/sessions/" + J.Str(session, "id") + "/q/" + k, null, sessionKey);
                n = k; current = q;
                SyncClock(J.Num(q, "remainingMs"));
                var rtl = J.Str(q, "dir") == "rtl";
                qnum.Text = "Question " + k + " of " + J.Number(J.Num(q, "count"));
                qtext.Text = J.Str(q, "text");
                qtext.RightToLeft = rtl ? RightToLeft.Yes : RightToLeft.No;
                qtext.TextAlign = ContentAlignment.TopLeft;
                choices.SuspendLayout();
                foreach (Control c in choices.Controls.Cast<Control>().ToList()) { choices.Controls.Remove(c); c.Dispose(); }
                var i = 0;
                foreach (var c in J.Arr(q, "choices"))
                {
                    var id = J.Str(c, "id");
                    var tile = new Tile { Text = J.Str(c, "text"), RightToLeft = rtl ? RightToLeft.Yes : RightToLeft.No, Chosen = J.Str(q, "selected") == id, Name = "choice-" + (++i), Tag = id };
                    tile.Click += async (s, e) => await Choose(id);
                    choices.Controls.Add(tile);
                }
                choices.ResumeLayout();
                mark.Toggled = J.Bool(q, "marked");
                prev.Enabled = k > 1;
                next.Enabled = k < (int)J.Num(q, "count");
                Show(sExam);
                sExam.PerformLayout();
            }
            catch (ApiError e) { await SessionError(e); }
        }

        async Task Choose(string id)
        {
            if (current == null || session == null) return;
            var before = J.Str(current, "selected");
            current["selected"] = id;
            foreach (Tile t in choices.Controls.OfType<Tile>()) t.Chosen = (string)t.Tag == id;
            try { Merge(await api.Call("PUT", "/api/exam/sessions/" + J.Str(session, "id") + "/q/" + n, Api.Body("choice", id), sessionKey)); }
            catch (ApiError e)
            {
                current["selected"] = before;
                foreach (Tile t in choices.Controls.OfType<Tile>()) t.Chosen = (string)t.Tag == before;
                await SessionError(e);
            }
        }

        async Task Mark()
        {
            if (current == null || session == null) return;
            var want = !J.Bool(current, "marked");
            try
            {
                Merge(await api.Call("PUT", "/api/exam/sessions/" + J.Str(session, "id") + "/q/" + n, Api.Body("marked", want), sessionKey));
                current["marked"] = want;
                mark.Toggled = want;
            }
            catch (ApiError e) { await SessionError(e); }
        }

        void Merge(Dictionary<string, object> s) { if (session == null) return; foreach (var kv in s) session[kv.Key] = kv.Value; if (J.Has(s, "remainingMs")) SyncClock(J.Num(s, "remainingMs")); }

        /* ================================================================== Screen 5: the exam report */
        readonly Label repHead = Ui.Text("Exam report", 13, true), repSub = Ui.Text("Question number", 13);
        readonly Panel grid = new Panel { BackColor = Ui.Win, AutoScroll = true, Name = "qgrid" };
        readonly Legend legend = new Legend();
        readonly TimerBox timer5 = new TimerBox();
        readonly FramePanel endBox = new FramePanel { LineColor = Ui.Panel, Name = "endbox" };
        readonly FlatButton endExam = new FlatButton("End exam", 13, true) { Name = "end-exam" };

        void BuildReport()
        {
            var t = new TopLine(sReport);
            sReport.Tag = t;
            endBox.Controls.Add(endExam);
            sReport.Controls.AddRange(new Control[] { repHead, repSub, grid, legend, timer5, endBox });
            sReport.Layout += (s, e) =>
            {
                var y = t.Place(sReport);
                var bottomH = Ui.D(64);
                var bottomY = sReport.ClientSize.Height - Ui.D(14) - bottomH;
                repHead.Location = new Point(Ui.D(18), y);
                repSub.Location = new Point(Ui.D(18), repHead.Bottom + Ui.D(2));
                legend.SetBounds(Ui.D(18), bottomY - Ui.D(14) - Ui.D(22), Ui.D(260), Ui.D(22));
                grid.SetBounds(Ui.D(18), repSub.Bottom + Ui.D(8), Math.Max(Ui.D(220), sReport.ClientSize.Width / 2), legend.Top - Ui.D(6) - (repSub.Bottom + Ui.D(8)));
                LayoutGrid();
                var W = sReport.ClientSize.Width - Ui.D(36);
                var bw = (W - Ui.D(22)) / 2;
                timer5.SetBounds(Ui.D(18), bottomY, bw, bottomH);
                endBox.SetBounds(Ui.D(18) + bw + Ui.D(22), bottomY, W - bw - Ui.D(22), bottomH);
                endExam.SetBounds((endBox.Width - Ui.D(130)) / 2, (endBox.Height - Ui.D(30)) / 2, Ui.D(130), Ui.D(30));
            };
            sReport.Resize += (s, e) => sReport.PerformLayout();
            endExam.Click += (s, e) => AskEnd();
        }

        void LayoutGrid()
        {
            var cells = grid.Controls.Cast<Control>().ToList();
            var rowH = Ui.D(22) + Ui.D(5);
            var colW = Ui.D(14) + Ui.D(4) + Ui.D(30) + Ui.D(14) + Ui.D(40);
            for (var i = 0; i + 1 < cells.Count; i += 2)
            {
                var k = i / 2;
                var col = k / 15; var row = k % 15;
                var x = Ui.D(2) + col * colW; var y = Ui.D(2) + row * rowH;
                cells[i].SetBounds(x, y, Ui.D(14), Ui.D(22));
                cells[i + 1].SetBounds(x + Ui.D(18), y, Ui.D(30), Ui.D(22));
            }
        }

        async Task OpenReport()
        {
            if (session == null) return;
            try { Merge(await api.Call("GET", "/api/exam/sessions/" + J.Str(session, "id"), null, sessionKey)); }
            catch (ApiError e) { await SessionError(e); return; }
            if (J.Str(session, "status") != "active") { await Ended(session); return; }
            grid.SuspendLayout();
            foreach (Control c in grid.Controls.Cast<Control>().ToList()) { grid.Controls.Remove(c); c.Dispose(); }
            var answered = J.Arr(session, "answered");
            var marked = J.Arr(session, "marked");
            for (var i = 0; i < answered.Count; i++)
            {
                var u = new Label { Text = answered[i] is bool a && a ? "" : "U", ForeColor = Ui.BrightRed, Font = Ui.Font(13, true), AutoSize = false, TextAlign = ContentAlignment.MiddleCenter, Name = "u-" + (i + 1) };
                var k = i + 1;
                var b = new NumberButton(k.ToString()) { Marked = i < marked.Count && marked[i] is bool m && m, Name = "q-" + k };
                b.Click += async (s, e) => await LoadQuestion(k);
                grid.Controls.Add(u);
                grid.Controls.Add(b);
            }
            grid.ResumeLayout();
            Show(sReport);
            sReport.PerformLayout();
        }

        void AskEnd()
        {
            if (session == null || ending) return;
            using (var d = new AskEndDialog())
            {
                ending = true;
                var r = d.ShowDialog(this);
                ending = false;
                if (r == DialogResult.Yes) _ = Submit();
            }
        }

        async Task Submit()
        {
            if (session == null) return;
            finishing = true;
            try { await Ended(await api.Call("POST", "/api/exam/sessions/" + J.Str(session, "id") + "/submit", new Dictionary<string, object>(), sessionKey)); }
            catch (ApiError e) { await SessionError(e); }
            finally { finishing = false; }
        }

        /* ================================================================== the end of an exam */
        async Task Ended(Dictionary<string, object> s)
        {
            session = null; current = null; sessionKey = null;
            EndExamMode();
            var status = J.Str(s, "status");
            var result = J.Obj(s, "result");
            var why = status == "expired" ? "The time ran out. Your answers were submitted." : status == "stopped" ? "The exam was stopped because of a violation." : "";
            double? score = result != null ? J.Num(result, "score") : (double?)null;
            double? total = result != null ? J.Num(result, "total") : (double?)null;
            /* the exam window closes; a small window shows the result */
            Hide();
            using (var w = new ResultWindow(score, total, result != null ? why : (why.Length > 0 ? why : "Your answers were submitted.")))
                w.ShowDialog();
            Show();
            WindowState = FormWindowState.Maximized;
            Activate();
            try { me = await api.Call("GET", "/api/exam/me"); api.SyncClock(J.Num(me, "serverTime")); }
            catch (ApiError) { SignOut(); return; }
            var st = J.Obj(me, "standing");
            if (J.Obj(st, "ban") != null || J.Obj(st, "timeout") != null) { SignOut(st); return; }
            RenderSubjects();
            Show(sSubjects);
        }

        async Task Resume(string id)
        {
            var key = Store.KeyFor(id);
            if (key == null)
            {
                RenderSubjects();
                Show(sSubjects);
                Say("You have an exam open that was started on another computer. It ends by itself when its time is up.");
                return;
            }
            sessionKey = key;
            session = new Dictionary<string, object> { ["id"] = id };
            try
            {
                var s = await api.Call("GET", "/api/exam/sessions/" + id, null, sessionKey);
                if (J.Str(s, "status") != "active") { await Ended(s); return; }
                SetUser();
                StartSession(s);
            }
            catch (ApiError e) { session = null; sessionKey = null; RenderSubjects(); Show(sSubjects); Say(e.Message); }
        }

        async Task<bool> AuthLost(ApiError e)
        {
            if (e.Status == 401 && e.Code != "signature") { await Task.Yield(); SignOut(); return true; }
            return false;
        }

        async Task SessionError(ApiError e)
        {
            if (e.Status == 409 && session != null)
            {
                try { await Ended(await api.Call("GET", "/api/exam/sessions/" + J.Str(session, "id"), null, sessionKey)); return; } catch (ApiError) { }
            }
            if (await AuthLost(e)) return;
            Say(e.Message);
        }

        void Say(string text)
        {
            using (var d = new MessageDialog(text)) d.ShowDialog(this);
        }

        /* ================================================================== the clock: the server's decides */
        void SyncClock(double remainingMs) { remainingAtClock = remainingMs; clockAt = Api.LocalNow(); PaintTimer(); }
        double Remaining() => Math.Max(0, remainingAtClock - (Api.LocalNow() - clockAt));
        void PaintTimer() { var m = (int)Math.Ceiling(Remaining() / 60000.0); timer4.Minutes = m; timer5.Minutes = m; }

        async Task ClockTick()
        {
            if (session == null || finishing) return;
            PaintTimer();
            if (Remaining() <= 0) await Submit();
        }

        async Task Heartbeat()
        {
            if (session == null || finishing) return;
            try
            {
                var s = await api.Call("POST", "/api/exam/sessions/" + J.Str(session, "id") + "/heartbeat", new Dictionary<string, object>(), sessionKey);
                if (J.Str(s, "status") != "active") { await Ended(s); return; }
                Merge(s);
            }
            catch (ApiError) { /* missed: try again next time */ }
        }

        /* ================================================================== violation reports */
        async void OnGuardReport(string category, bool verified, List<object> signals)
        {
            if (session == null) return;
            var sid = J.Str(session, "id");
            var key = sessionKey;
            var reason = signals.Select((x) => J.Str(x, "code")).FirstOrDefault() ?? category;
            var v = Native.WindowsVersion();
            var report = Api.Body(
                "sessionId", sid, "category", category, "confidence", verified ? "verified" : "suspected", "reasonCode", reason, "signals", signals,
                "client", Api.Body("version", Api.Version, "os", "Windows " + v.Major + "." + v.Minor + "." + v.Build, "build", "net48"));
            try
            {
                var r = await api.Call("POST", "/api/exam/violations", report, key);
                if (J.Bool(r, "warning") && session != null && J.Str(session, "id") == sid)
                    Say("Screenshots are not allowed during exams. Print Screen does nothing while the exam is open, so no picture was taken. This is a warning only: carry on with your exam.");
                else if (J.Bool(r, "counted") && session != null && J.Str(session, "id") == sid)
                {
                    try { await Ended(await api.Call("GET", "/api/exam/sessions/" + sid, null, key)); }
                    catch (ApiError) { SignOut(J.Obj(r, "standing")); }
                }
            }
            catch (ApiError e) when (e.Status == 0 || e.Status >= 500)
            {
                /* no internet: keep it (encrypted) and send it when the server can be reached */
                Store.Queue(api.Username, sid, key, report);
            }
            catch (ApiError) { }
        }

        async Task FlushOutbox()
        {
            if (api.Token == null || api.Username == null) return;
            foreach (var item in Store.Pending(api.Username))
            {
                try { await api.Call("POST", "/api/exam/violations", J.Obj(item, "report"), J.Str(item, "key")); Store.Remove(item); }
                catch (ApiError e) { if (e.Status != 0 && e.Status < 500) Store.Remove(item); else return; }
            }
        }
    }

    /* "الوقت المتبقي: 12": the minutes left, whole minutes, no unit word (owner's mockup) */
    sealed class TimerBox : FramePanel
    {
        int minutes;
        public int Minutes { get => minutes; set { if (minutes != value) { minutes = value; Invalidate(); } } }
        public TimerBox() { LineColor = Ui.Panel; Name = "timer"; AccessibleName = "Time left"; }
        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            var g = e.Graphics;
            var label = "الوقت المتبقي:";
            var f1 = Ui.Font(15, true); var f2 = Ui.Font(17, true);
            var flags = TextFormatFlags.NoPadding | TextFormatFlags.RightToLeft | TextFormatFlags.SingleLine;
            var s1 = TextRenderer.MeasureText(g, label, f1, Size.Empty, flags);
            var num = minutes.ToString();
            var s2 = TextRenderer.MeasureText(g, num, f2, Size.Empty, TextFormatFlags.NoPadding);
            var right = Width - Ui.D(14) - Ui.D(2);
            TextRenderer.DrawText(g, label, f1, new Point(right - s1.Width, (Height - s1.Height) / 2), Color.Black, flags);
            TextRenderer.DrawText(g, num, f2, new Point(right - s1.Width - Ui.D(6) - s2.Width, (Height - s2.Height) / 2), Color.Black, TextFormatFlags.NoPadding);
            AccessibleDescription = minutes.ToString();
        }
    }

    /* "U = unanswered   [marked] = marked" */
    sealed class Legend : Control
    {
        public Legend() { SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer, true); BackColor = Ui.Win; Font = Ui.Font(13); }
        protected override void OnPaint(PaintEventArgs e)
        {
            var g = e.Graphics;
            var bold = Ui.Font(13, true);
            var x = 0;
            var flags = TextFormatFlags.NoPadding | TextFormatFlags.SingleLine | TextFormatFlags.VerticalCenter;
            void Draw(string t, Font f, Color c) { var s = TextRenderer.MeasureText(g, t, f, Size.Empty, flags); TextRenderer.DrawText(g, t, f, new Rectangle(x, 0, s.Width + 1, Height), c, flags); x += s.Width; }
            Draw("U", bold, Ui.BrightRed);
            Draw(" = unanswered", Font, Color.Black);
            x += Ui.D(14);
            var box = Ui.D(13); var y = (Height - box) / 2;
            using (var b = new SolidBrush(Ui.Btn)) g.FillRectangle(b, x, y, box, box);
            Ui.Border(g, new Rectangle(x, y, box, box), Ui.DialogLine, 1);
            var s6 = Ui.D(6);
            using (var b = new SolidBrush(Color.Black)) g.FillPolygon(b, new[] { new Point(x + box - s6, y), new Point(x + box, y), new Point(x + box, y + s6) });
            x += box;
            Draw(" = marked", Font, Color.Black);
        }
    }
}
