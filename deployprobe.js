const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("OWNERS=" + sh("for id in 1834 148 1728 1685 1683 1827; do echo -n \"inode $id: \"; for p in /proc/[0-9]*; do for f in $p/fd/*; do t=$(readlink $f 2>/dev/null); [ \"$t\" = \"socket:[$id]\" ] && echo -n \"$p($(tr '\\0' ' ' < $p/cmdline 2>/dev/null | head -c 80)) \"; done; done; echo; done").slice(0,2000));
for (const s of ["/run/cell/cell.sock","/run/apm/apm.sock","/run/metrics/metrics.sock"]) {
  console.log("GET " + s + " => " + sh("curl -sS --max-time 4 --unix-socket " + s + " -i 'http://localhost/' 2>&1 | head -c 300").slice(0,300).replace(/\n/g," | "));
  console.log("PING " + s + " => " + sh("curl -sS --max-time 4 --unix-socket " + s + " -H 'content-type: application/json' -d '{}' -w ' [%{http_code}]' 'http://localhost/vercel.api.jobs_on_hive.spawn.v1.SpawnService/Ping' 2>&1 | head -c 200").slice(0,200));
}
console.log("CELLSTR=" + sh("ls -la /run/cell /run/apm /run/metrics 2>&1 | head -30").slice(0,800));
