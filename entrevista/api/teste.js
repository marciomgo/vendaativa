import { carregar, salvar, idDoCodigo } from "../lib/store.js";

// O jogo chama aqui no fim da partida: POST {t: CODIGO, partidaId, resultado, respostas, tecnico}
// Liga o resultado do teste à ficha da entrevista.
const ORIGENS = ["https://jogo.meuguiaoutdoor.com.br"];

export default async function handler(req, res) {
  const origem = req.headers.origin;
  if (origem && ORIGENS.includes(origem)) res.setHeader("Access-Control-Allow-Origin", origem);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).end();
  try {
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const codigo = String(b.t || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
    const id = codigo && (await idDoCodigo(codigo));
    const ent = id && (await carregar(id));
    if (!ent) return res.status(404).json({ erro: "código não encontrado" });
    const teste = {
      partidaId: String(b.partidaId || "").slice(0, 60),
      resultado: String(b.resultado || "").slice(0, 30),
      respostas: b.respostas && typeof b.respostas === "object" ? JSON.parse(JSON.stringify(b.respostas).slice(0, 2000)) : null,
      duracaoS: Number(b.tecnico?.duracaoS) || null,
      parque: String(b.parque || b.tecnico?.parque || "").slice(0, 60),
      quando: Date.now(),
    };
    ent.testes = (ent.testes || []).filter((x) => !teste.partidaId || x.partidaId !== teste.partidaId);
    ent.testes.push(teste);
    ent.testes = ent.testes.slice(-20);
    await salvar(ent);
    return res.json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(400).json({ erro: "formato inválido" });
  }
}
