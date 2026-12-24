const { execFileSync } = require("child_process");
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const host = String(Object.values(urls)[0] || "").replace(/^https?:\/\//, "");
console.log("HOST=" + host);
const out = execFileSync("curl", ["-sS","--max-time","20","https://" + host + "/api/echo"], { encoding: "utf8", maxBuffer: 4*1024*1024 });
console.log("hasTrusted_raw=" + (out.includes("trusted-oidc") ? "Y" : "N"));
let j; try { j = JSON.parse(out); } catch (e) { console.log("parse err", e.message, out.slice(0,300)); process.exit(0); }
const sc = (j.headers || {})["x-vercel-sc-headers"] || (j.ctxHeaders || {})["x-vercel-sc-headers"] || "";
console.log("sc_len=" + sc.length);
try {
  const o = JSON.parse(sc);
  console.log("sc_keys=" + Object.keys(o).join(","));
  for (const k of Object.keys(o)) console.log("SC " + k + " => len=" + String(o[k]).length + " head=" + String(o[k]).slice(0, 160));
} catch (e) { console.log("sc raw=" + sc.slice(0, 1500)); }
// also all header names
console.log("HDRNAMES=" + Object.keys(j.headers || {}).join(","));
