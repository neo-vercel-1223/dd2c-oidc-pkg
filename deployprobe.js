const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("CTR=" + sh("which ctr nerdctl crictl grpcurl 2>&1; ls -la /var/run/docker/containerd/ 2>&1").slice(0,800));
console.log("GPROBE=" + sh("cd /vercel/jobs/repo && node grpcprobe.js 2>&1").slice(0,4000));
