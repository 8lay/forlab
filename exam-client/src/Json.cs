using System;
using System.Collections.Generic;
using System.Globalization;
using System.Text;

namespace Forlab.Exam
{
    /* A small JSON reader and writer, so the app needs no extra files.
       Objects read as Dictionary<string, object>, arrays as List<object>, numbers as double.
       The writer writes exactly what JavaScript's JSON.stringify writes for the same value: the server signs and
       checks requests over JSON.stringify of the body, so the two must agree byte for byte. */
    static class Json
    {
        public static string Write(object value)
        {
            var sb = new StringBuilder();
            WriteValue(sb, value);
            return sb.ToString();
        }

        static void WriteValue(StringBuilder sb, object v)
        {
            switch (v)
            {
                case null: sb.Append("null"); break;
                case bool b: sb.Append(b ? "true" : "false"); break;
                case string s: WriteString(sb, s); break;
                case int i: sb.Append(i.ToString(CultureInfo.InvariantCulture)); break;
                case long l: sb.Append(l.ToString(CultureInfo.InvariantCulture)); break;
                case double d:
                    if (double.IsNaN(d) || double.IsInfinity(d)) sb.Append("null");
                    else if (d == Math.Floor(d) && Math.Abs(d) < 1e15) sb.Append(((long)d).ToString(CultureInfo.InvariantCulture));
                    else sb.Append(d.ToString("R", CultureInfo.InvariantCulture));
                    break;
                case IDictionary<string, object> o:
                    sb.Append('{');
                    var first = true;
                    foreach (var kv in o)
                    {
                        if (!first) sb.Append(',');
                        first = false;
                        WriteString(sb, kv.Key);
                        sb.Append(':');
                        WriteValue(sb, kv.Value);
                    }
                    sb.Append('}');
                    break;
                case System.Collections.IEnumerable list:
                    sb.Append('[');
                    var f = true;
                    foreach (var item in list)
                    {
                        if (!f) sb.Append(',');
                        f = false;
                        WriteValue(sb, item);
                    }
                    sb.Append(']');
                    break;
                default: WriteString(sb, Convert.ToString(v, CultureInfo.InvariantCulture)); break;
            }
        }

        /* JSON.stringify's escaping: quote, backslash, the short control escapes, other control characters and lone
           surrogates as lowercase \u escapes, everything else as it is */
        static void WriteString(StringBuilder sb, string s)
        {
            sb.Append('"');
            for (var i = 0; i < s.Length; i++)
            {
                var c = s[i];
                switch (c)
                {
                    case '"': sb.Append("\\\""); break;
                    case '\\': sb.Append("\\\\"); break;
                    case '\b': sb.Append("\\b"); break;
                    case '\f': sb.Append("\\f"); break;
                    case '\n': sb.Append("\\n"); break;
                    case '\r': sb.Append("\\r"); break;
                    case '\t': sb.Append("\\t"); break;
                    default:
                        if (c < 0x20) sb.Append("\\u").Append(((int)c).ToString("x4"));
                        else if (char.IsHighSurrogate(c) && i + 1 < s.Length && char.IsLowSurrogate(s[i + 1])) { sb.Append(c).Append(s[i + 1]); i++; }
                        else if (char.IsSurrogate(c)) sb.Append("\\u").Append(((int)c).ToString("x4"));
                        else sb.Append(c);
                        break;
                }
            }
            sb.Append('"');
        }

        public static object Read(string text)
        {
            var p = new Parser(text ?? "");
            p.Skip();
            var v = p.Value();
            p.Skip();
            if (p.Pos != p.Text.Length) throw new FormatException("Extra text after JSON.");
            return v;
        }

        sealed class Parser
        {
            public readonly string Text;
            public int Pos;
            public Parser(string t) { Text = t; }

            public void Skip() { while (Pos < Text.Length && char.IsWhiteSpace(Text[Pos])) Pos++; }

            char Peek() => Pos < Text.Length ? Text[Pos] : '\0';

            public object Value()
            {
                Skip();
                var c = Peek();
                if (c == '{') return Obj();
                if (c == '[') return Arr();
                if (c == '"') return Str();
                if (c == 't' && Take("true")) return true;
                if (c == 'f' && Take("false")) return false;
                if (c == 'n' && Take("null")) return null;
                if (c == '-' || char.IsDigit(c)) return Num();
                throw new FormatException("Bad JSON at " + Pos);
            }

            bool Take(string word)
            {
                if (string.CompareOrdinal(Text, Pos, word, 0, word.Length) != 0) return false;
                Pos += word.Length;
                return true;
            }

            Dictionary<string, object> Obj()
            {
                var o = new Dictionary<string, object>();
                Pos++;
                Skip();
                if (Peek() == '}') { Pos++; return o; }
                while (true)
                {
                    Skip();
                    var k = Str();
                    Skip();
                    if (Peek() != ':') throw new FormatException("Expected : at " + Pos);
                    Pos++;
                    o[k] = Value();
                    Skip();
                    if (Peek() == ',') { Pos++; continue; }
                    if (Peek() == '}') { Pos++; return o; }
                    throw new FormatException("Expected , or } at " + Pos);
                }
            }

            List<object> Arr()
            {
                var a = new List<object>();
                Pos++;
                Skip();
                if (Peek() == ']') { Pos++; return a; }
                while (true)
                {
                    a.Add(Value());
                    Skip();
                    if (Peek() == ',') { Pos++; continue; }
                    if (Peek() == ']') { Pos++; return a; }
                    throw new FormatException("Expected , or ] at " + Pos);
                }
            }

            string Str()
            {
                if (Peek() != '"') throw new FormatException("Expected a string at " + Pos);
                Pos++;
                var sb = new StringBuilder();
                while (Pos < Text.Length)
                {
                    var c = Text[Pos++];
                    if (c == '"') return sb.ToString();
                    if (c != '\\') { sb.Append(c); continue; }
                    var e = Text[Pos++];
                    switch (e)
                    {
                        case 'b': sb.Append('\b'); break;
                        case 'f': sb.Append('\f'); break;
                        case 'n': sb.Append('\n'); break;
                        case 'r': sb.Append('\r'); break;
                        case 't': sb.Append('\t'); break;
                        case 'u': sb.Append((char)Convert.ToInt32(Text.Substring(Pos, 4), 16)); Pos += 4; break;
                        default: sb.Append(e); break;
                    }
                }
                throw new FormatException("Unfinished string.");
            }

            double Num()
            {
                var start = Pos;
                while (Pos < Text.Length && "+-0123456789.eE".IndexOf(Text[Pos]) >= 0) Pos++;
                return double.Parse(Text.Substring(start, Pos - start), NumberStyles.Float, CultureInfo.InvariantCulture);
            }
        }
    }

    /* easy reading of the server's answers */
    static class J
    {
        public static Dictionary<string, object> Obj(object o, string key) => (o as Dictionary<string, object>) != null && ((Dictionary<string, object>)o).TryGetValue(key, out var v) ? v as Dictionary<string, object> : null;
        public static List<object> Arr(object o, string key) => (o as Dictionary<string, object>) != null && ((Dictionary<string, object>)o).TryGetValue(key, out var v) ? v as List<object> : new List<object>();
        public static string Str(object o, string key) => (o as Dictionary<string, object>) != null && ((Dictionary<string, object>)o).TryGetValue(key, out var v) && v != null ? Convert.ToString(v, CultureInfo.InvariantCulture) : null;
        public static double Num(object o, string key, double fallback = 0) => (o as Dictionary<string, object>) != null && ((Dictionary<string, object>)o).TryGetValue(key, out var v) && v is double d ? d : fallback;
        public static bool Bool(object o, string key) => (o as Dictionary<string, object>) != null && ((Dictionary<string, object>)o).TryGetValue(key, out var v) && v is bool b && b;
        public static bool Has(object o, string key) => (o as Dictionary<string, object>) != null && ((Dictionary<string, object>)o).TryGetValue(key, out var v) && v != null;

        /* a number as people write it: 12, 12.5 */
        public static string Number(double d) => d == Math.Floor(d) ? ((long)d).ToString(CultureInfo.InvariantCulture) : d.ToString("0.##", CultureInfo.InvariantCulture);
    }
}
