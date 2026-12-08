import { randomUUID } from "node:crypto";
import { salvar, carregar, contar } from "../lib/store.js";
import { LIMITES } from "../lib/roteiro.js";
import { responder, resumir, transcricao, INICIO } from "../lib/conversa.js";

const MAX_TEXTO = LIMITES.letrasPorResposta;
const MAX_MENSAGENS = 1 + LIMITES.respostasPorConversa * 2; // abertura + pares pergunta/resposta
const DIA = 24 * 60 * 60;
const hoje = () => new Date().toISOString().slice(0, 10);

// GET  /api/chat?id=...           -> retoma uma conversa (se a pessoa recarregar a página)
// POST /api/chat {nome}           -> começa uma conversa nova
// POST /api/chat {id, texto}      -> envia uma resposta
export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const ent = req.query?.id && (await carregar(String(req.query.id)));
      if (!ent) return res.status(404).json({ erro: "não encontrada" });
      return res.json({ id: ent.id, mensagens: transcricao(ent), fim: ent.fim });
    }
    if (req.method !== "POST") return res.status(405).end();

    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    let ent;

    if (!body.id) {
      const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "?").split(",")[0].trim();
      if ((await contar(`limite:ip:${hoje()}:${ip}`, DIA)) > LIMITES.conversasPorPessoaDia) {
        return res.status(429).json({ erro: "Você já começou várias conversas hoje. Obrigada! Tente de novo amanhã." });
      }
      if ((await contar(`limite:dia:${hoje()}`, DIA)) > LIMITES.conversasPorDia) {
        return res.status(429).json({ erro: "Hoje já conversamos com muita gente! Tente de novo amanhã, por favor." });
      }
      const nome = String(body.nome || "").trim().slice(0, 60);
      const origem = String(body.origem || "").trim().slice(0, 60);
      ent = { id: randomUUID(), nome, origem, criado: Date.now(), fim: false, resumo: "", messages: [] };
      ent.messages.push({ role: "user", content: `${INICIO} Primeiro nome da pessoa: ${nome || "não informado"}.` });
    } else {
      ent = await carregar(String(body.id));
      if (!ent) return res.status(404).json({ erro: "Conversa não encontrada." });
      if (ent.fim) return res.json({ resposta: "Essa conversa já terminou. Obrigada!", fim: true });
      const texto = String(body.texto || "").trim().slice(0, MAX_TEXTO);
      if (!texto) return res.status(400).json({ erro: "Mensagem vazia." });
      if (ent.messages.length >= MAX_MENSAGENS) {
        ent.fim = true;
        await salvar(ent);
        return res.json({ resposta: "Chegamos ao limite desta conversa. Muito obrigada!", fim: true });
      }
      const ultima = ent.messages.length + 2 >= MAX_MENSAGENS;
      ent.messages.push({ role: "user", content: ultima ? `${texto}\n\n[aviso do sistema: esta é a última resposta permitida; agradeça, encerre agora e termine com [FIM]]` : texto });
    }

    const r = await responder(ent.messages);
    if (!r.content) {
      // recusa: não guarda a última mensagem, pede para reformular
      if (body.id) ent.messages.pop();
      return res.json({ id: ent.id, resposta: r.texto, fim: false });
    }
    ent.messages.push({ role: "assistant", content: r.content });
    ent.atualizado = Date.now();
    if (r.fim) {
      ent.fim = true;
      try { ent.resumo = await resumir(ent); } catch (e) { console.error("resumo", e); }
    }
    await salvar(ent);
    return res.json({ id: ent.id, resposta: r.texto, fim: r.fim });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ erro: "Tive um problema aqui. Tenta enviar de novo daqui a pouco?" });
  }
}
