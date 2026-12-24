const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 4*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("RUNTIME_DIR=" + sh("ls -laR /vercel/jobs/.vercel-ci-runtime 2>&1 | head -80").slice(0,3000));
console.log("TMP=" + sh("ls -la /tmp 2>&1 | head -40; ls -laR /tmp/vercel-ci 2>&1 | head -60").slice(0,2500));
console.log("INITOIDC=" + sh("ls -la /usr/local/bin/init-oidc; /usr/local/bin/init-oidc --help 2>&1 | head -40").slice(0,1500));
console.log("INITOIDC_STR=" + sh("tr -c '[:print:]' '\\n' < /usr/local/bin/init-oidc | grep -Ei 'oidc|token|env|VAR|DEPLOY|file|--' | head -60").slice(0,2500));
console.log("TASKENV=" + sh("cat /proc/self/environ | tr '\\0' '\\n' | sort | head -80").slice(0,2500));
