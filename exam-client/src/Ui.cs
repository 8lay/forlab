using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;

namespace Forlab.Exam
{
    /* The look: a Windows 7/10 program on a grey window, flat light-grey buttons that turn blue under the mouse,
       Tahoma for English and Arabic, square corners. The same colours as the browser preview
       (exam/index.html, the exam app on the website). */
    static class Ui
    {
        public static readonly Color Win = Hex(0xF0F0F0), Btn = Hex(0xE1E1E1), BtnLine = Hex(0xADADAD), Blue = Hex(0x0078D7),
            Hover = Hex(0xE5F1FB), Down = Hex(0xCCE4F7), DownLine = Hex(0x005499), Frame = Color.Black, Panel = Hex(0x808080),
            Sel = Hex(0xCCE8FF), Red = Hex(0xC00000), BrightRed = Hex(0xE00000), Muted = Hex(0x555555), DialogLine = Hex(0x707070),
            TileHover = Hex(0x1A86DD), TileDown = Hex(0x006CC1), Disabled = Hex(0xCCCCCC), DisabledLine = Hex(0xBFBFBF), DisabledText = Hex(0x838383);

        public static float Scale = 1f;
        public static int D(double px) => (int)Math.Round(px * Scale);

        public static Color Hex(int rgb) => Color.FromArgb((rgb >> 16) & 255, (rgb >> 8) & 255, rgb & 255);

        /* sizes in CSS pixels, as in the preview; the process is DPI-aware, so points follow the screen's scale */
        public static Font Font(float px, bool bold = false) => new Font("Tahoma", px * 0.75f, bold ? FontStyle.Bold : FontStyle.Regular, GraphicsUnit.Point);

        public static TextFormatFlags Flags(bool rtl, HorizontalAlignment align, bool wrap)
        {
            var f = TextFormatFlags.VerticalCenter | TextFormatFlags.NoPrefix | (wrap ? TextFormatFlags.WordBreak : TextFormatFlags.SingleLine | TextFormatFlags.EndEllipsis);
            if (rtl) f |= TextFormatFlags.RightToLeft;
            if (align == HorizontalAlignment.Center) f |= TextFormatFlags.HorizontalCenter;
            else if ((align == HorizontalAlignment.Right) != rtl) f |= TextFormatFlags.Right;
            return f;
        }

        public static void Border(Graphics g, Rectangle r, Color c, int w)
        {
            if (w <= 0) return;
            using (var b = new SolidBrush(c))
            {
                g.FillRectangle(b, r.X, r.Y, r.Width, w);
                g.FillRectangle(b, r.X, r.Bottom - w, r.Width, w);
                g.FillRectangle(b, r.X, r.Y, w, r.Height);
                g.FillRectangle(b, r.Right - w, r.Y, w, r.Height);
            }
        }

        public static Label Text(string text, float px, bool bold = false, Color? color = null)
        {
            return new Label { Text = text, Font = Font(px, bold), AutoSize = true, ForeColor = color ?? Color.Black, BackColor = Color.Transparent, UseMnemonic = false };
        }
    }

    /* A flat button: light grey with a thin grey line, blue under the mouse, darker blue while pressed.
       Toggled is the "chosen" state (a unit, an exam, a marked question). */
    class FlatButton : Button
    {
        bool hover, down;
        bool toggled;
        public int Line = 1;
        public Color LineColor = Ui.BtnLine;
        public bool Primary;
        public HorizontalAlignment Align = HorizontalAlignment.Center;
        public bool Toggled { get => toggled; set { toggled = value; Invalidate(); } }

        public FlatButton(string text, float px = 13, bool bold = false)
        {
            Text = text;
            Font = Ui.Font(px, bold);
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw, true);
            UseMnemonic = false;
            Cursor = Cursors.Default;
        }

        protected override void OnMouseEnter(EventArgs e) { hover = true; Invalidate(); base.OnMouseEnter(e); }
        protected override void OnMouseLeave(EventArgs e) { hover = false; down = false; Invalidate(); base.OnMouseLeave(e); }
        protected override void OnMouseDown(MouseEventArgs e) { if (e.Button == MouseButtons.Left) { down = true; Invalidate(); } base.OnMouseDown(e); }
        protected override void OnMouseUp(MouseEventArgs e) { down = false; Invalidate(); base.OnMouseUp(e); }
        protected override void OnEnabledChanged(EventArgs e) { Invalidate(); base.OnEnabledChanged(e); }

        protected override void OnPaint(PaintEventArgs e)
        {
            var g = e.Graphics;
            var r = ClientRectangle;
            Color back, line, fore = Color.Black;
            if (!Enabled) { back = Ui.Disabled; line = Ui.DisabledLine; fore = Ui.DisabledText; }
            else if (down) { back = Ui.Down; line = Ui.DownLine; }
            else if (hover) { back = Ui.Hover; line = Ui.Blue; }
            else if (toggled) { back = Ui.Sel; line = Ui.Blue; }
            else { back = Ui.Btn; line = Primary ? Ui.Blue : LineColor; }
            using (var b = new SolidBrush(back)) g.FillRectangle(b, r);
            var w = Math.Max(1, Ui.D(Line));
            Ui.Border(g, r, line, w);
            if (Primary && Enabled && !hover && !down && !toggled) Ui.Border(g, Rectangle.Inflate(r, -w, -w), Ui.Blue, 1);
            var rtl = RightToLeft == RightToLeft.Yes;
            /* 10 px on each side, less on small buttons (unit and question numbers) so their text always fits */
            var pad = Math.Max(Ui.D(1), Math.Min(Ui.D(10), (r.Width - TextRenderer.MeasureText(g, Text, Font).Width) / 2 - Ui.D(1)));
            var tr = new Rectangle(r.X + pad, r.Y + 1, r.Width - pad * 2, r.Height - 2);
            TextRenderer.DrawText(g, Text, Font, tr, fore, Ui.Flags(rtl, Align, false));
            if (Focused && ShowFocusCues)
            {
                var f = Rectangle.Inflate(r, -Ui.D(4), -Ui.D(4));
                ControlPaint.DrawFocusRectangle(g, f, Color.Black, back);
            }
            PaintExtra(g, r);
        }

        protected virtual void PaintExtra(Graphics g, Rectangle r) { }
    }

    /* a question number in the exam report: a small corner triangle when the question is marked */
    sealed class NumberButton : FlatButton
    {
        public bool Marked;
        public NumberButton(string text) : base(text, 11) { LineColor = Ui.DialogLine; }
        protected override void PaintExtra(Graphics g, Rectangle r)
        {
            if (!Marked) return;
            var s = Ui.D(8);
            using (var b = new SolidBrush(Color.Black)) g.FillPolygon(b, new[] { new Point(r.Right - s, r.Top), new Point(r.Right, r.Top), new Point(r.Right, r.Top + s) });
        }
    }

    /* An answer: a blue tile with a round radio button and white text. In Arabic the radio button is on the right. */
    sealed class Tile : Button
    {
        bool hover, down, chosen;
        public bool Chosen { get => chosen; set { chosen = value; AccessibleDescription = value ? "chosen" : ""; Invalidate(); } }

        public Tile()
        {
            Font = Ui.Font(15);
            SetStyle(ControlStyles.UserPaint | ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw, true);
            UseMnemonic = false;
            AccessibleRole = AccessibleRole.RadioButton;
        }

        protected override void OnMouseEnter(EventArgs e) { hover = true; Invalidate(); base.OnMouseEnter(e); }
        protected override void OnMouseLeave(EventArgs e) { hover = false; down = false; Invalidate(); base.OnMouseLeave(e); }
        protected override void OnMouseDown(MouseEventArgs e) { if (e.Button == MouseButtons.Left) { down = true; Invalidate(); } base.OnMouseDown(e); }
        protected override void OnMouseUp(MouseEventArgs e) { down = false; Invalidate(); base.OnMouseUp(e); }

        protected override void OnPaint(PaintEventArgs e)
        {
            var g = e.Graphics;
            var r = ClientRectangle;
            using (var b = new SolidBrush(down ? Ui.TileDown : hover ? Ui.TileHover : Ui.Blue)) g.FillRectangle(b, r);
            var rtl = RightToLeft == RightToLeft.Yes;
            var pad = Ui.D(22);
            var dot = Ui.D(18);
            var gap = Ui.D(14);
            var cx = rtl ? r.Right - pad - dot : r.X + pad;
            var cy = r.Y + (r.Height - dot) / 2;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            using (var white = new SolidBrush(Color.White)) g.FillEllipse(white, cx, cy, dot, dot);
            using (var pen = new Pen(Ui.Hex(0x333333), Math.Max(1, Ui.D(1)))) g.DrawEllipse(pen, cx, cy, dot - 1, dot - 1);
            if (chosen)
            {
                var inner = Ui.D(8);
                using (var b = new SolidBrush(Ui.Hex(0x333333))) g.FillEllipse(b, cx + (dot - inner) / 2f, cy + (dot - inner) / 2f, inner, inner);
            }
            g.SmoothingMode = SmoothingMode.None;
            var textX = rtl ? r.X + pad : cx + dot + gap;
            var textW = r.Width - pad * 2 - dot - gap;
            TextRenderer.DrawText(g, Text, Font, new Rectangle(textX, r.Y + Ui.D(6), textW, r.Height - Ui.D(12)), Color.White, Ui.Flags(rtl, HorizontalAlignment.Left, true));
            if (Focused && ShowFocusCues) ControlPaint.DrawFocusRectangle(g, Rectangle.Inflate(r, -Ui.D(4), -Ui.D(4)), Color.White, Ui.Blue);
        }
    }

    /* A panel with a square frame. BottomExtra thickens the bottom line (the navigation box in the mockup).
       StartBar draws the grey bar inside the question box, on the side the text starts. */
    class FramePanel : Panel
    {
        public int Line = 2;
        public int BottomExtra;
        public Color LineColor = Ui.Frame;
        public bool StartBar;
        public bool StartBarOnRight;

        public FramePanel()
        {
            SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw | ControlStyles.UserPaint, true);
            BackColor = Ui.Win;
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            var g = e.Graphics;
            var r = ClientRectangle;
            var w = Ui.D(Line);
            Ui.Border(g, r, LineColor, w);
            if (BottomExtra > 0) using (var b = new SolidBrush(LineColor)) g.FillRectangle(b, r.X, r.Bottom - Ui.D(Line + BottomExtra), r.Width, Ui.D(Line + BottomExtra));
            if (StartBar)
            {
                var bw = Ui.D(7);
                var inset = Ui.D(6) + w;
                var x = StartBarOnRight ? r.Right - inset - bw : r.X + inset;
                using (var b = new SolidBrush(Ui.Panel)) g.FillRectangle(b, x, r.Y + inset, bw, r.Height - inset * 2);
            }
        }
    }

    /* A small window in the app's style, shown on top of the main window: the end-exam question and messages.
       It is protected from screen capture like every window of the app. */
    class SmallDialog : Form
    {
        protected readonly Panel Body;
        public SmallDialog(string title, int width)
        {
            Text = title;
            Font = Ui.Font(13);
            BackColor = Ui.Win;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = false;
            ShowInTaskbar = false;
            StartPosition = FormStartPosition.CenterParent;
            AutoScaleMode = AutoScaleMode.None;
            Icon = App.Icon;
            ClientSize = new Size(Ui.D(width), Ui.D(160));
            Body = new Panel { Dock = DockStyle.Fill, BackColor = Ui.Win, Padding = new Padding(Ui.D(22), Ui.D(20), Ui.D(22), Ui.D(16)) };
            Controls.Add(Body);
        }

        protected override void OnHandleCreated(EventArgs e) { base.OnHandleCreated(e); Protection.Protect(this); }
    }

    sealed class AskEndDialog : SmallDialog
    {
        public AskEndDialog() : base("Forlab exam", 350)
        {
            var q = new Label { Text = "Are you sure you want to end the exam?", Font = Ui.Font(17), AutoSize = false, UseMnemonic = false };
            var yes = new FlatButton("Yes", 14) { DialogResult = DialogResult.Yes, Name = "end-yes" };
            var no = new FlatButton("No", 14) { DialogResult = DialogResult.No, Name = "end-no" };
            Body.Controls.AddRange(new Control[] { q, yes, no });
            AcceptButton = no;
            CancelButton = no;
            ClientSize = new Size(Ui.D(350), Ui.D(170));
            Body.Layout += (s, e) =>
            {
                var w = Body.ClientSize.Width - Ui.D(44);
                q.SetBounds(Ui.D(22), Ui.D(20), w, Ui.D(56));
                var bw = Ui.D(124); var bh = Ui.D(34); var y = Body.ClientSize.Height - Ui.D(16) - bh;
                yes.SetBounds(Ui.D(22), y, bw, bh);
                no.SetBounds(Body.ClientSize.Width - Ui.D(22) - bw, y, bw, bh);
            };
            Shown += (s, e) => no.Focus();
        }
    }

    sealed class MessageDialog : SmallDialog
    {
        public MessageDialog(string message) : base("Forlab exam", 380)
        {
            var q = new Label { Text = message, Font = Ui.Font(13), AutoSize = false, UseMnemonic = false };
            var ok = new FlatButton("OK", 13) { DialogResult = DialogResult.OK, Name = "alert-ok", Primary = true };
            Body.Controls.AddRange(new Control[] { q, ok });
            AcceptButton = ok;
            CancelButton = ok;
            using (var g = CreateGraphics())
            {
                var size = TextRenderer.MeasureText(g, message, q.Font, new Size(Ui.D(336), 2000), TextFormatFlags.WordBreak);
                ClientSize = new Size(Ui.D(380), Math.Max(Ui.D(130), size.Height + Ui.D(100)));
            }
            Body.Layout += (s, e) =>
            {
                q.SetBounds(Ui.D(22), Ui.D(20), Body.ClientSize.Width - Ui.D(44), Body.ClientSize.Height - Ui.D(80));
                var bw = Ui.D(80); var bh = Ui.D(28);
                ok.SetBounds(Body.ClientSize.Width - Ui.D(22) - bw, Body.ClientSize.Height - Ui.D(16) - bh, bw, bh);
            };
        }
    }

    /* After the exam: the exam window closes and this small window shows "نتيجتك هي:" with the score over the total.
       Ok (or the window's X) goes back to the main window. Owner's design, 2026-12-04. */
    sealed class ResultWindow : Form
    {
        public ResultWindow(double? score, double? total, string note)
        {
            Text = "";
            ShowIcon = false;
            Icon = App.Icon;
            Font = Ui.Font(13);
            BackColor = Ui.Win;
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            MinimizeBox = true;
            ShowInTaskbar = true;
            StartPosition = FormStartPosition.CenterScreen;
            TopMost = true;  /* in front even after Windows' own screenshot tool, so the student sees the result */
            AutoScaleMode = AutoScaleMode.None;
            Name = "result";

            var head = new Label { Text = "نتيجتك هي:", Font = Ui.Font(34, true), AutoSize = false, TextAlign = ContentAlignment.MiddleCenter, RightToLeft = RightToLeft.Yes, UseMnemonic = false, Name = "res-h" };
            var top = new Label { Text = score.HasValue ? J.Number(score.Value) : "", Font = Ui.Font(40, true), AutoSize = false, TextAlign = ContentAlignment.MiddleCenter, Name = "res-score" };
            var line = new Panel { BackColor = Color.Black };
            var bottom = new Label { Text = total.HasValue ? J.Number(total.Value) : "", Font = Ui.Font(40, true), AutoSize = false, TextAlign = ContentAlignment.MiddleCenter, Name = "res-total" };
            var msg = new Label { Text = note ?? "", Font = Ui.Font(13), AutoSize = false, TextAlign = ContentAlignment.MiddleCenter, UseMnemonic = false, Name = "res-note" };
            var ok = new FlatButton("Ok", 18, true) { Line = 2, LineColor = Color.Black, DialogResult = DialogResult.OK, Name = "ended-ok" };
            Controls.AddRange(new Control[] { head, top, line, bottom, msg, ok });
            AcceptButton = ok;
            CancelButton = ok;
            var hasScore = score.HasValue && total.HasValue;
            top.Visible = line.Visible = bottom.Visible = hasScore;
            var hasNote = !string.IsNullOrEmpty(note);
            msg.Visible = hasNote;

            var W = Ui.D(300);
            var y = Ui.D(20);
            head.SetBounds(0, y, W, Ui.D(48)); y += Ui.D(48) + Ui.D(14);
            if (hasScore)
            {
                top.SetBounds(0, y, W, Ui.D(48)); y += Ui.D(48) + Ui.D(8);
                line.SetBounds((W - Ui.D(225)) / 2, y, Ui.D(225), Math.Max(2, Ui.D(2))); y += Ui.D(2) + Ui.D(8);
                bottom.SetBounds(0, y, W, Ui.D(48)); y += Ui.D(48);
            }
            if (hasNote) { msg.SetBounds(Ui.D(14), y + Ui.D(6), W - Ui.D(28), Ui.D(40)); y += Ui.D(46); }
            y += Ui.D(16);
            ok.SetBounds((W - Ui.D(120)) / 2, y, Ui.D(120), Ui.D(36)); y += Ui.D(36) + Ui.D(20);
            ClientSize = new Size(W, y);
            Shown += (s, e) => { Activate(); ok.Focus(); };
        }

        protected override void OnHandleCreated(EventArgs e) { base.OnHandleCreated(e); Protection.Protect(this); }
    }
}
