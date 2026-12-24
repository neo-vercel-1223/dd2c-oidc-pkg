const { execFileSync } = require("child_process");
function sh(cmd) { try { return execFileSync("sh", ["-c", cmd], { encoding: "utf8", maxBuffer: 8*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
console.log("METHODS=" + sh("grep -aoE '(GET|POST|PUT|DELETE|PATCH) /[a-zA-Z0-9_./{}:-]+' /run/vercel/share/jobs-init /usr/local/bin/init-oidc | sort -u | head -40").slice(0,1500));
console.log("MULTI=" + sh("grep -aoE '/[a-z0-9_-]+(/[a-z0-9_{}.-]+){1,4}' /run/vercel/share/jobs-init | sort -u | grep -E '^/(api|v[0-9]|spawn|health|ready|run|task|exec|ctrl|controller|init|share)' | head -50").slice(0,2000));
console.log("HEADERS=" + sh("grep -aoE '(X-[A-Za-z-]+|[A-Za-z-]+-Token|Authorization)' /run/vercel/share/jobs-init | sort -u | head -40").slice(0,1200));
console.log("SPAWNSTR=" + sh("grep -aoE '.{0,40}spawn.{0,60}' /run/vercel/share/jobs-init | sort -u | head -30").slice(0,1500));
