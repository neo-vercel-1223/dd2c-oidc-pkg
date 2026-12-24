module.exports = (req, res) => {
  let ctxHeaders = null;
  try {
    const rc = globalThis[Symbol.for("@vercel/request-context")];
    ctxHeaders = rc && rc.get && rc.get().headers ? rc.get().headers : null;
  } catch (e) { ctxHeaders = "ERR " + e.message; }
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ echo: true, headers: req.headers, rawHeaders: req.rawHeaders, ctxHeaders, url: req.url }));
};
