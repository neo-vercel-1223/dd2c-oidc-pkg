const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("RUNVERCEL=" + sh("ls -laR /run/vercel 2>&1 | head -100").slice(0,3000));
console.log("INIT_DIR=" + sh("ls -la /run/vercel/share 2>&1 | head -40").slice(0,1500));
console.log("INIT_BIN=" + sh("ls -la /run/vercel/* 2>&1 | head -30; ls -la /run/vercel/share/jobs-init 2>&1").slice(0,1000));
console.log("INIT_STR=" + sh("tr -c '[:print:]' '\\n' < /run/vercel/share/jobs-init 2>/dev/null | grep -Ei 'oidc|token|shared|sock|sub|invocation|_vercel' | head -60").slice(0,2000));
console.log("PID1_ENV=" + sh("tr '\\0' '\\n' < /proc/1/environ | head -40").slice(0,1500));
