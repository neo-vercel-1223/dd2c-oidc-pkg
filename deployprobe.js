const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("PID1_FD=" + sh("ls -l /proc/1/fd 2>&1 | head -30").slice(0,1500));
console.log("MOUNT=" + sh("grep -i 'vercel\\|share' /proc/self/mountinfo | head -10").slice(0,800));
console.log("PIDNS=" + sh("ls /proc | grep -E '^[0-9]+$' | tr '\\n' ' '").slice(0,300));
console.log("RUNROOT=" + sh("ls -la /proc/1/root/run/vercel/share 2>&1 | head").slice(0,500));
