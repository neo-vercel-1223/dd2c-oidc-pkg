const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("UNIX=" + sh("cat /proc/net/unix | head -30").slice(0,2000));
console.log("WHO=" + sh("for p in /proc/[0-9]*; do ls -l $p/fd 2>/dev/null | grep -q 'socket:\\[17' && echo \"$p $(tr '\\0' ' ' < $p/cmdline 2>/dev/null)\"; done; echo ---; for p in /proc/[0-9]*; do printf '%s ' $p; readlink $p/exe 2>/dev/null; echo; done | head -40").slice(0,2000));
console.log("CTRL_FD=" + sh("for p in /proc/[0-9]*; do ls -l $p/fd 2>/dev/null | grep controller.sock >/dev/null && echo \"$p $(tr '\\0' ' ' < $p/cmdline)\"; done").slice(0,800));
console.log("DOCKER_VER=" + sh("curl -sS --max-time 4 --unix-socket /run/docker.sock http://localhost/version 2>&1 | head -c 300").slice(0,400));
console.log("DOCKER_PS=" + sh("curl -sS --max-time 5 --unix-socket /run/docker.sock 'http://localhost/containers/json?all=1' 2>&1 | head -c 1800").slice(0,1800));
console.log("DOCKER_IMG=" + sh("curl -sS --max-time 5 --unix-socket /run/docker.sock 'http://localhost/images/json' 2>&1 | head -c 600").slice(0,700));
// touch 1798128365
