// Servidor só para testar no computador (a Vercel não usa este arquivo).
// Uso: MODO_TESTE=1 PAINEL_SENHA=teste node dev-server.mjs
import http from "node:http";
import fs from "node:fs";
import chat from "./api/chat.js";
import painel from "./api/painel.js";
import teste from "./api/teste.js";

const rotas = { "/api/chat": chat, "/api/painel": painel, "/api/teste": teste };
http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (o) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
  if (rotas[url.pathname]) {
    let corpo = "";
    for await (const c of req) corpo += c;
    try { req.body = corpo ? JSON.parse(corpo) : {}; } catch { req.body = corpo; }
    req.query = Object.fromEntries(url.searchParams);
    return rotas[url.pathname](req, res);
  }
  const arq = url.pathname === "/" ? "index.html" : url.pathname === "/painel" ? "painel.html" : url.pathname.slice(1);
  if (!/^[\w.-]+\.html$/.test(arq) || !fs.existsSync(arq)) { res.statusCode = 404; return res.end("404"); }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(fs.readFileSync(arq));
}).listen(process.env.PORT || 3000, () => console.log("http://localhost:" + (process.env.PORT || 3000)));
