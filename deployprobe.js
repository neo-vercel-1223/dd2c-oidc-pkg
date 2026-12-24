const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
const base = "curl -sS --max-time 4 --unix-socket /run/vercel/share/controller.sock";
for (const proc of ["Ping","Spawn","Kill","Stop","CloseLogs"]) {
  const p = "/vercel.api.jobs_on_hive.spawn.v1.SpawnService/" + proc;
  console.log("RPC " + proc + " => " + sh(base + " -H 'content-type: application/json' -d '{}' -i 'http://localhost" + p + "' 2>&1 | head -c 400").slice(0,400));
}
console.log("INITPING=" + sh("curl -sS --max-time 4 --unix-socket /run/vercel/share/init.sock -H 'content-type: application/json' -d '{}' -i 'http://localhost/vercel.api.jobs_on_hive.spawn.v1.SpawnService/Ping' 2>&1 | head -c 400").slice(0,400));
