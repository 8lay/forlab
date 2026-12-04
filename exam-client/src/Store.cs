using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography;
using System.Text;

namespace Forlab.Exam
{
    /* What the app keeps on this computer, encrypted for this Windows user (DPAPI):
       - the key of each open exam, so the app can carry on after it was closed or crashed;
       - violation reports that could not be sent yet (no internet), sent as soon as the server can be reached.
       Deleting this file deletes nothing that matters: the server already has every report it received, and it
       keeps the clock, so an exam still ends on time. */
    static class Store
    {
        static readonly byte[] Entropy = Encoding.UTF8.GetBytes("forlab-exam-store-v1");
        static string FilePath => Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Forlab", "Exam", "store.dat");

        static Dictionary<string, object> Load()
        {
            try
            {
                if (!File.Exists(FilePath)) return New();
                var bytes = ProtectedData.Unprotect(File.ReadAllBytes(FilePath), Entropy, DataProtectionScope.CurrentUser);
                return Json.Read(Encoding.UTF8.GetString(bytes)) as Dictionary<string, object> ?? New();
            }
            catch (Exception) { return New(); }
        }

        static Dictionary<string, object> New() => new Dictionary<string, object> { ["keys"] = new Dictionary<string, object>(), ["outbox"] = new List<object>() };

        static void Save(Dictionary<string, object> d)
        {
            try
            {
                Directory.CreateDirectory(Path.GetDirectoryName(FilePath));
                var bytes = ProtectedData.Protect(Encoding.UTF8.GetBytes(Json.Write(d)), Entropy, DataProtectionScope.CurrentUser);
                var tmp = FilePath + ".tmp";
                File.WriteAllBytes(tmp, bytes);
                if (File.Exists(FilePath)) File.Replace(tmp, FilePath, null); else File.Move(tmp, FilePath);
            }
            catch (Exception) { /* nothing to do: the server is the record */ }
        }

        static Dictionary<string, object> Keys(Dictionary<string, object> d) => d["keys"] as Dictionary<string, object> ?? (Dictionary<string, object>)(d["keys"] = new Dictionary<string, object>());
        static List<object> Outbox(Dictionary<string, object> d) => d["outbox"] as List<object> ?? (List<object>)(d["outbox"] = new List<object>());

        public static void SaveKey(string sessionId, string key, string username)
        {
            var d = Load();
            Keys(d)[sessionId] = new Dictionary<string, object> { ["key"] = key, ["user"] = username, ["at"] = (double)Api.LocalNow() };
            /* forget keys older than two days */
            foreach (var k in new List<string>(Keys(d).Keys))
                if (Api.LocalNow() - J.Num(Keys(d)[k], "at") > 2 * 86400000.0) Keys(d).Remove(k);
            Save(d);
        }

        public static string KeyFor(string sessionId)
        {
            var d = Load();
            return Keys(d).TryGetValue(sessionId, out var v) ? J.Str(v, "key") : null;
        }

        public static void Queue(string username, string sessionId, string key, Dictionary<string, object> report)
        {
            var d = Load();
            var box = Outbox(d);
            box.Add(new Dictionary<string, object> { ["user"] = username, ["sessionId"] = sessionId, ["key"] = key, ["report"] = report, ["at"] = (double)Api.LocalNow() });
            while (box.Count > 50) box.RemoveAt(0);
            Save(d);
        }

        public static List<Dictionary<string, object>> Pending(string username)
        {
            var list = new List<Dictionary<string, object>>();
            foreach (var o in Outbox(Load())) if (o is Dictionary<string, object> item && string.Equals(J.Str(item, "user"), username, StringComparison.OrdinalIgnoreCase)) list.Add(item);
            return list;
        }

        public static void Remove(Dictionary<string, object> item)
        {
            var d = Load();
            var box = Outbox(d);
            box.RemoveAll((o) => J.Num(o, "at") == J.Num(item, "at") && J.Str(o, "sessionId") == J.Str(item, "sessionId"));
            Save(d);
        }
    }
}
