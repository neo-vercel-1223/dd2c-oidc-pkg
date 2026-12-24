const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
const B="/usr/local/bin/init-oidc";
console.log("CTX_OIDC=" + sh("grep -aoE '.{0,50}oidc.{0,70}' " + B + " | sort -u | head -40").slice(0,3000));
console.log("CTX_DEPL=" + sh("grep -aoE '.{0,50}deployment.{0,70}' " + B + " | sort -u | head -30").slice(0,2000));
console.log("CTX_TRUST=" + sh("grep -aoE '.{0,50}trusted.{0,70}' " + B + " | sort -u | head -20").slice(0,1500));
console.log("CTX_JOH=" + sh("grep -aoE '.{0,40}JOH_.{0,60}' " + B + " /run/vercel/share/jobs-init | sort -u | head -30").slice(0,1500));
