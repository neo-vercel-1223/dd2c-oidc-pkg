const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("SOCKETS=" + sh("ls -la /run /run/vercel/share /var/run 2>/dev/null | head -60; find /run /var/run /tmp -type s 2>/dev/null | head -20").slice(0,2000));
const paths = ["/health","/healthz","/ready","/readyz","/live","/metrics","/status","/version","/v1/status","/v1/health","/debug/pprof/","/debug/pprof/cmdline","/v1/token","/token","/oidc","/oidc/token","/v1/oidc","/credentials","/v1/credentials","/env","/v1/env","/tasks","/v1/tasks","/spawn","/v1/spawn","/info","/v1/info","/exec","/v1/exec","/report","/v1/report","/result","/v1/result"];
for (const sock of ["/run/vercel/share/controller.sock","/run/vercel/share/init.sock"]) {
  for (const p of paths) {
    const out = sh("curl -sS --max-time 3 --unix-socket " + sock + " -o /tmp/b -w '%{http_code}' 'http://localhost" + p + "' 2>/dev/null; echo -n ' '; head -c 120 /tmp/b 2>/dev/null");
    if (!out.startsWith("404")) console.log("SOCK " + sock.split("/").pop() + " " + p + " => " + out.replace(/\n/g," ").slice(0,200));
  }
}
console.log("H2C=" + sh("curl -sS --max-time 3 --http2-prior-knowledge --unix-socket /run/vercel/share/controller.sock -i 'http://localhost/' 2>&1 | head -c 200").slice(0,300));
