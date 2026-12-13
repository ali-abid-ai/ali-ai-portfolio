import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream";
import { createBrotliCompress, createGzip } from "node:zlib";

const root = path.resolve(process.cwd());
const port = Number(process.env.PORT || 4173);
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".vcf": "text/vcard; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2"
};
const compressible = new Set([".html", ".css", ".js", ".mjs", ".json", ".svg", ".xml", ".txt", ".vcf", ".webmanifest"]);

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", "Cache-Control": "no-store" });
    return res.end("Method not allowed");
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400, { "Cache-Control": "no-store" });
    return res.end("Bad request");
  }

  if (pathname.endsWith("/")) pathname += "index.html";
  const filePath = path.resolve(root, "." + pathname);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    res.writeHead(403, { "Cache-Control": "no-store" });
    return res.end("Forbidden");
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
      return res.end("Not found");
    }

    const extension = path.extname(filePath).toLowerCase();
    const headers = {
      "Content-Type": mimeTypes[extension] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Vary": "Accept-Encoding"
    };
    const accepted = req.headers["accept-encoding"] || "";
    let compressor = null;
    if (compressible.has(extension) && /\bbr\b/.test(accepted)) {
      compressor = createBrotliCompress();
      headers["Content-Encoding"] = "br";
    } else if (compressible.has(extension) && /\bgzip\b/.test(accepted)) {
      compressor = createGzip();
      headers["Content-Encoding"] = "gzip";
    } else {
      headers["Content-Length"] = stat.size;
    }

    res.writeHead(200, headers);
    if (req.method === "HEAD") return res.end();
    const source = fs.createReadStream(filePath);
    if (compressor) pipeline(source, compressor, res, error => {
      if (error && !res.destroyed) res.destroy(error);
    });
    else pipeline(source, res, error => {
      if (error && !res.destroyed) res.destroy(error);
    });
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio test server listening on http://127.0.0.1:${port} (Brotli/gzip enabled)`);
});
