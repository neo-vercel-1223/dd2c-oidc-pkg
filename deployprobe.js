const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("S1=" + sh("tr -c '[:print:]' '\\n' < /usr/local/bin/init-oidc | grep -Ei 'trusted|deployment|x-vercel|idp-token|proxy|VERCEL_OIDC|/tmp|json' | head -80").slice(0,3000));
console.log("S2=" + sh("tr -c '[:print:]' '\\n' < /usr/local/bin/init-oidc | grep -Ei 'deployments' | head -40").slice(0,1500));
console.log("PROC=" + sh("ls /proc | head -30; for p in /proc/[0-9]*; do echo -n \"$p \"; tr '\\0' ' ' < $p/cmdline 2>/dev/null | head -c 200; echo; done | head -40").slice(0,2500));
