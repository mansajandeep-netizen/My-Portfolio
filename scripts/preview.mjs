// Local preview of the built site with the contact form backend running, the way Netlify serves it.
// Usage: npm run preview   (builds the site first, then serves it at http://localhost:8888)
// Secrets such as RESEND_API_KEY are read from .env.local, which is never committed.
import { build } from "esbuild";
import { existsSync, readFileSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const port = Number(process.env.PORT || 8888);

// Load simple KEY=VALUE lines from .env and .env.local (later files win; variables set in the shell win
// over both). Re-read on every form submission, so saving .env.local takes effect without a restart.
const shellEnv = new Set(Object.keys(process.env));
function loadEnvFiles() {
  for (const name of [".env", ".env.local"]) {
    const file = path.join(root, name);
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (!match || line.trimStart().startsWith("#") || shellEnv.has(match[1])) continue;
      const value = match[2].replace(/^(['"])(.*)\1$/, "$2");
      if (value) process.env[match[1]] = value;
      else delete process.env[match[1]];
    }
  }
}
loadEnvFiles();

if (!existsSync(path.join(outDir, "index.html"))) {
  console.error("No build found in out/. Run `npm run build` first (or use `npm run preview`).");
  process.exit(1);
}

// Bundle the function the same way Netlify does, then load it.
const bundle = path.join(root, ".netlify", "local", "contact.mjs");
await build({
  entryPoints: [path.join(root, "netlify", "functions", "contact.mts")],
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  outfile: bundle,
  logLevel: "warning",
});
const { default: handler, config } = await import(`${pathToFileURL(bundle).href}?t=${Date.now()}`);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${port}`);

  if (url.pathname === config.path) {
    loadEnvFiles();
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const headers = Object.entries(req.headers).filter(([, v]) => typeof v === "string");
    const request = new Request(url, {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : Buffer.concat(chunks),
    });
    const response = await handler(request, { ip: req.socket.remoteAddress });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
    console.log(`${req.method} ${url.pathname} -> ${response.status}`);
    return;
  }

  let file = path.join(outDir, decodeURIComponent(url.pathname));
  if (!file.startsWith(outDir)) {
    res.writeHead(403).end();
    return;
  }
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
  } catch {
    if (existsSync(`${file}.html`)) file = `${file}.html`;
  }
  try {
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": types[".html"] });
    res.end(await readFile(path.join(outDir, "404.html")));
  }
});

server.listen(port, () => {
  const key = process.env.RESEND_API_KEY ? "set" : "missing (add it to .env.local)";
  console.log(`Site and contact backend: http://localhost:${port}`);
  console.log(`RESEND_API_KEY: ${key}; messages go to ${process.env.CONTACT_TO_EMAIL || "the email in src/content/site.ts"}`);
});
