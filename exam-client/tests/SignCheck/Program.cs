using System;
using System.Collections.Generic;
using System.IO;
using Forlab.Exam;

/* reads cases [{ method, path, ts, key, body }] and prints, per case, the app's JSON body and signature */
static class Program
{
    static void Main(string[] args)
    {
        var cases = (List<object>)Json.Read(File.ReadAllText(args[0]));
        var outList = new List<object>();
        foreach (Dictionary<string, object> c in cases)
        {
            var body = c["body"];
            var json = body == null ? "{}" : Json.Write(body);
            outList.Add(new Dictionary<string, object> { ["json"] = json, ["sig"] = Api.Sign((string)c["key"], (string)c["method"], (string)c["path"], (long)(double)c["ts"], json) });
        }
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.Write(Json.Write(outList));
    }
}
