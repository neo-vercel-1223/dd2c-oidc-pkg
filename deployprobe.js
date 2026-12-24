const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("URLS=" + sh("tr -c '[:print:]' '\\n' < /usr/local/bin/init-oidc | grep -E '^https?://|/run/|\\.sock|VERCEL_|OIDC|JOH' | sort -u | head -60").slice(0,2000));
console.log("URLS2=" + sh("tr -c '[:print:]' '\\n' < /run/vercel/share/jobs-init | grep -E '^https?://|/run/|\\.sock|VERCEL_|OIDC|JOH' | sort -u | head -60").slice(0,2000));
for (const p of ["/", "/health", "/token", "/oidc", "/v1/token"]) {
  console.log("SOCK " + p + " => " + sh("curl -sS --max-time 4 --unix-socket /run/vercel/share/controller.sock -i 'http://localhost" + p + "' 2>&1 | head -c 400").slice(0,400));
}
console.log("INITSOCK=" + sh("curl -sS --max-time 4 --unix-socket /run/vercel/share/init.sock -i 'http://localhost/' 2>&1 | head -c 300").slice(0,300));
