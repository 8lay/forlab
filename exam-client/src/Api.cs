using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;

namespace Forlab.Exam
{
    sealed class ApiError : Exception
    {
        public readonly int Status;
        public readonly Dictionary<string, object> Body;
        public ApiError(int status, string message, Dictionary<string, object> body) : base(message) { Status = status; Body = body ?? new Dictionary<string, object>(); }
        public string Code => J.Str(Body, "code");
    }

    /* Talks to the Forlab server. The server keeps the questions, the answers, the clock and the marks; the app only
       shows them. Requests on an exam are signed with the exam's own key (HMAC-SHA256), as api/exams.js checks. */
    sealed class Api
    {
        public const string Version = "1.0.0";
        const string LiveServer = "https://forlab-api-8lay-ecb3cmfpd7gxbmba.italynorth-01.azurewebsites.net";

        public readonly string Base;
        /* true only when the app talks to a test server on this computer (FORLAB_EXAM_API=http://localhost:...) */
        public readonly bool LocalTest;
        public string Token;
        public string Username;
        long clockOffsetMs;
        static readonly HttpClient Http = MakeClient();

        public Api()
        {
            var custom = Environment.GetEnvironmentVariable("FORLAB_EXAM_API");
            if (!string.IsNullOrWhiteSpace(custom) && Uri.TryCreate(custom.Trim(), UriKind.Absolute, out var u) && (u.Host == "localhost" || u.Host == "127.0.0.1"))
            {
                Base = u.GetLeftPart(UriPartial.Authority);
                LocalTest = true;
            }
            else Base = LiveServer;
        }

        static HttpClient MakeClient()
        {
            ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
            var h = new HttpClientHandler { UseCookies = false, AllowAutoRedirect = false };
            var c = new HttpClient(h) { Timeout = TimeSpan.FromSeconds(25) };
            c.DefaultRequestHeaders.Add("X-Forlab-Client", "exam-desktop/" + Version);
            c.DefaultRequestHeaders.UserAgent.ParseAdd("ForlabExam/" + Version);
            return c;
        }

        public static long LocalNow() => DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        public long ServerNow() => LocalNow() + clockOffsetMs;
        public void SyncClock(double serverTimeMs) { if (serverTimeMs > 0) clockOffsetMs = (long)serverTimeMs - LocalNow(); }

        public async Task<Dictionary<string, object>> Call(string method, string path, Dictionary<string, object> body = null, string signKey = null)
        {
            var json = body == null ? null : Json.Write(body);
            using (var req = new HttpRequestMessage(new HttpMethod(method), Base + path))
            {
                if (Token != null) req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", Token);
                if (json != null) req.Content = new StringContent(json, new UTF8Encoding(false), "application/json");
                if (signKey != null)
                {
                    var ts = ServerNow();
                    req.Headers.Add("X-Exam-Ts", ts.ToString(System.Globalization.CultureInfo.InvariantCulture));
                    req.Headers.Add("X-Exam-Sig", Sign(signKey, method, path, ts, json ?? "{}"));
                }
                HttpResponseMessage res;
                try { res = await Http.SendAsync(req).ConfigureAwait(true); }
                catch (Exception e)
                {
                    /* On a test server on this computer, say what went wrong, so the Windows test can show it. */
                    var why = LocalTest ? " (" + e.GetBaseException().GetType().Name + ": " + e.GetBaseException().Message + ")" : "";
                    throw new ApiError(0, "The Forlab server could not be reached. Check your internet connection and try again." + why, null);
                }
                using (res)
                {
                    var text = await res.Content.ReadAsStringAsync().ConfigureAwait(true);
                    Dictionary<string, object> parsed;
                    try { parsed = Json.Read(text) as Dictionary<string, object>; } catch (Exception) { parsed = null; }
                    if (!res.IsSuccessStatusCode)
                    {
                        var msg = J.Str(parsed, "error") ?? "The Forlab server could not answer (" + (int)res.StatusCode + ").";
                        throw new ApiError((int)res.StatusCode, msg, parsed);
                    }
                    return parsed ?? new Dictionary<string, object>();
                }
            }
        }

        /* HMAC-SHA256 over METHOD \n path \n time \n sha256(body as JSON.stringify writes it), base64url */
        public static string Sign(string key, string method, string path, long ts, string canonicalBody)
        {
            string bodyHash;
            using (var sha = SHA256.Create()) bodyHash = Hex(sha.ComputeHash(Encoding.UTF8.GetBytes(canonicalBody)));
            using (var mac = new HMACSHA256(Encoding.UTF8.GetBytes(key)))
            {
                var sig = mac.ComputeHash(Encoding.UTF8.GetBytes(method.ToUpperInvariant() + "\n" + path + "\n" + ts.ToString(System.Globalization.CultureInfo.InvariantCulture) + "\n" + bodyHash));
                return Convert.ToBase64String(sig).TrimEnd('=').Replace('+', '-').Replace('/', '_');
            }
        }

        static string Hex(byte[] b)
        {
            var sb = new StringBuilder(b.Length * 2);
            foreach (var x in b) sb.Append(x.ToString("x2"));
            return sb.ToString();
        }

        public static Dictionary<string, object> Body(params object[] pairs)
        {
            var d = new Dictionary<string, object>();
            for (var i = 0; i + 1 < pairs.Length; i += 2) d[(string)pairs[i]] = pairs[i + 1];
            return d;
        }
    }
}
