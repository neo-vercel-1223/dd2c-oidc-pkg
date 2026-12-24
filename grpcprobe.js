const http2 = require("http2");
const net = require("net");
function call(sock, path, ns) {
  return new Promise((resolve) => {
    const client = http2.connect("http://localhost", { createConnection: () => net.connect(sock) });
    client.on("error", (e) => resolve("ERR " + e.message));
    const headers = { ":method": "POST", ":path": path, "content-type": "application/grpc", "te": "trailers" };
    if (ns) headers["containerd-namespace"] = ns;
    const req = client.request(headers);
    const chunks = [];
    req.on("response", (h) => { });
    req.on("data", (d) => chunks.push(d));
    req.on("end", () => {
      const buf = Buffer.concat(chunks);
      const s = buf.toString("latin1").replace(/[^\x20-\x7e]+/g, " ").replace(/\s+/g, " ").trim();
      let extra = "";
      try { const t = req.sentTrailers || {}; } catch (e) {}
      client.close();
      resolve("len=" + buf.length + " txt=" + s.slice(0, 600));
    });
    req.on("error", (e) => resolve("RERR " + e.message));
    req.end(Buffer.from([0, 0, 0, 0, 0]));
    setTimeout(() => { try { client.close(); } catch (e) {} resolve("TIMEOUT"); }, 5000);
  });
}
(async () => {
  const S = "/var/run/docker/containerd/containerd.sock";
  console.log("NS=" + await call(S, "/containerd.services.namespaces.v1.Namespaces/List"));
  for (const ns of ["moby","default","k8s.io"]) {
    console.log("CTRS_" + ns + "=" + await call(S, "/containerd.services.containers.v1.Containers/List", ns));
    console.log("IMGS_" + ns + "=" + await call(S, "/containerd.services.images.v1.Images/List", ns));
  }
  console.log("VERSION=" + await call(S, "/containerd.services.version.v1.Version/Version"));
})();
