const { execFileSync } = require("child_process");
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const host = String(Object.values(urls)[0] || "").replace(/^https?:\/\//, "");
console.log("HOST=" + host);
const out = execFileSync("curl", ["-sS","--max-time","20","https://" + host + "/api/echo"], { encoding: "utf8", maxBuffer: 4*1024*1024 });
console.log("hasTrusted=" + (out.includes("trusted-oidc") ? "Y" : "N") + " len=" + out.length);
const j = JSON.parse(out);
console.log("RAW=" + JSON.stringify(j.rawHeaders));
console.log("CTX=" + JSON.stringify(j.ctxHeaders));
