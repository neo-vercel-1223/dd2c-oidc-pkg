const { execFileSync } = require("child_process");
function sh(args) { try { return execFileSync("curl", args, { encoding: "utf8", maxBuffer: 4*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const host = String(Object.values(urls)[0] || "").replace(/^https?:\/\//, "");
console.log("HOST=" + host);
for (const m of ["OPTIONS", "GET", "POST", "PUT", "PATCH", "DELETE"]) {
  const out = sh(["-sS","--max-time","20","-X",m,"-i","https://" + host + "/api/echo"]);
  console.log("=== " + m + " len=" + out.length + " hasTrusted=" + (out.includes("trusted-oidc") ? "Y" : "N"));
  console.log(out.slice(0, 4000));
}
