const { execFileSync } = require("child_process");
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const proj = process.env.VERCEL_OIDC_PROJECT_URLS || "";
console.log("PROJECT_URLS=" + proj);
const list = [];
for (const v of Object.values(urls)) list.push(String(v));
try { const o = JSON.parse(proj); for (const v of Object.values(o)) list.push(String(v)); } catch (e) {}
for (const h0 of list) {
  const host = String(h0).replace(/^https?:\/\//, "");
  let out = "";
  try { out = execFileSync("curl", ["-sS","--max-time","20","-i","https://" + host + "/api/echo"], { encoding: "utf8", maxBuffer: 4*1024*1024 }); } catch (e) { out = "ERR " + (e.stdout||"") + (e.stderr||""); }
  console.log("=== " + host + " hasTrusted=" + (out.includes("trusted-oidc") ? "Y" : "N") + " len=" + out.length);
  console.log(out.slice(-1500));
}
