const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("PATHS_INITOIDC=" + sh("tr -c '[:print:]' '\\n' < /usr/local/bin/init-oidc | grep -E '^/[a-zA-Z0-9_./-]{2,40}$' | sort -u | head -60").slice(0,1200));
console.log("PATHS_JOBSINIT=" + sh("tr -c '[:print:]' '\\n' < /run/vercel/share/jobs-init | grep -E '^/[a-zA-Z0-9_./-]{2,40}$' | sort -u | head -80").slice(0,1500));
console.log("OIDC_LINES=" + sh("tr -c '[:print:]' '\\n' < /usr/local/bin/init-oidc | grep -i 'oidc' | head -40").slice(0,2000));
