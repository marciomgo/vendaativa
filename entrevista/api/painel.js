import { listar, carregar, salvar, bancoConfigurado } from "../lib/store.js";
import { transcricao, resumir } from "../lib/conversa.js";

// GET  /api/painel            (cabeçalho x-senha)  -> todas as entrevistas
// POST /api/painel {id}       (cabeçalho x-senha)  -> gera o resumo de uma conversa que parou no meio
export default async function handler(req, res) {
  const senha = process.env.PAINEL_SENHA;
  if (!senha || req.headers["x-senha"] !== senha) return res.status(401).json({ erro: "Senha errada." });
  try {
    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const ent = await carregar(String(body.id || ""));
      if (!ent) return res.status(404).json({ erro: "não encontrada" });
      ent.resumo = await resumir(ent);
      await salvar(ent);
      return res.json({ resumo: ent.resumo });
    }
    const todas = await listar();
    return res.json({
      bancoConfigurado,
      entrevistas: todas.map((e) => ({
        id: e.id, codigo: e.codigo, convidado: !!e.convidado, testes: e.testes || [], nome: e.nome, origem: e.origem, criado: e.criado, atualizado: e.atualizado,
        fim: e.fim, resumo: e.resumo, mensagens: transcricao(e),
      })),
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ erro: "Erro ao carregar." });
  }
}
