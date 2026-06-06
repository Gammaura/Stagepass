const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT || 8080);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  let normalizedPath = "index.html";
  try {
    normalizedPath = path.normalize(decodeURIComponent(url.pathname)).replace(/^[/\\]+/, "");
  } catch (error) {
    response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Bad request");
    return;
  }
  const safePath = normalizedPath.startsWith("..") ? "index.html" : normalizedPath;
  const filePath = path.join(root, safePath === "" ? "index.html" : safePath);
  const ext = path.extname(filePath);

  fs.readFile(filePath, (error, data) => {
    if (error) {
      const canFallback = request.method === "GET" && (!ext || ext === ".html");
      if (canFallback) {
        fs.readFile(path.join(root, "index.html"), (fallbackError, fallback) => {
          response.writeHead(fallbackError ? 404 : 200, { "Content-Type": "text/html; charset=utf-8" });
          response.end(fallbackError ? "Not found" : fallback);
        });
        return;
      }

      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    response.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    response.end(data);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`StagePass Live running at http://127.0.0.1:${port}`);
});
