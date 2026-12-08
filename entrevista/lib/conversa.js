import Anthropic from "@anthropic-ai/sdk";
import { MODELO, SISTEMA, RESUMO, JOGO_URL } from "./roteiro.js";

const MOCK = process.env.MODO_TESTE === "1"; // respostas falsas, sem gastar nada
let client;
const api = () => (client ??= new Anthropic());

export const INICIO = "[início da conversa]";

function textoDe(content) {
  if (typeof content === "string") return content;
  return content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
}

// Conversa legível: [{quem: "ia"|"pessoa", texto}]
export function transcricao(ent) {
  return ent.messages
    .filter((m, i) => !(i === 0 && m.role === "user"))
    .map((m) => ({ quem: m.role === "assistant" ? "ia" : "pessoa", texto: comConvite(limpar(textoDe(m.content).replace(/\n\n\[aviso do sistema:[\s\S]*$/, "")), ent.codigo) }))
    .filter((m) => m.texto);
}

const limpar = (t) => t.replace(/\[FIM\]/g, "").trim();

export const linkDoTeste = (codigo) => `${JOGO_URL}?t=${codigo}`;
// Troca a marca [CONVITE] pelo link pessoal do teste.
export const comConvite = (t, codigo) => t.replace(/\[CONVITE\]/g, codigo ? linkDoTeste(codigo) : "");

// Manda a conversa ao Claude e devolve {texto, fim, content}
export async function responder(messages) {
  if (MOCK) {
    const n = messages.filter((m) => m.role === "user").length;
    const fim = n >= 4;
    const texto = fim ? "Muito obrigada pela conversa! Ajudou demais.\n[FIM]" : n === 3 ? "Aqui está o seu link do teste:\n[CONVITE]\nAbra no parque." : `Pergunta de teste número ${n}. Me conta mais?`;
    return { texto: limpar(texto), fim, content: [{ type: "text", text: texto }] };
  }
  const r = await api().messages.create({
    model: MODELO,
    max_tokens: 1500,
    output_config: { effort: "low" },
    cache_control: { type: "ephemeral" },
    system: SISTEMA,
    messages,
  });
  if (r.stop_reason === "refusal") {
    return { texto: "Desculpe, não consegui entender. Pode dizer de outro jeito?", fim: false, content: null };
  }
  const bruto = textoDe(r.content);
  return { texto: limpar(bruto), fim: bruto.includes("[FIM]"), content: r.content };
}

export async function resumir(ent) {
  const conversa = transcricao(ent)
    .map((m) => `${m.quem === "ia" ? "ENTREVISTADORA" : "PESSOA"}: ${m.texto}`)
    .join("\n\n");
  if (MOCK) return "PERFIL: teste\nNOTA DE DOR (1 a 5): 3 (teste)";
  const r = await api().messages.create({
    model: MODELO,
    max_tokens: 4000,
    output_config: { effort: "low" },
    system: RESUMO,
    messages: [{ role: "user", content: `Nome informado: ${ent.nome || "não informado"}\n\nENTREVISTA:\n\n${conversa}` }],
  });
  return r.stop_reason === "refusal" ? "(não foi possível gerar o resumo)" : textoDe(r.content);
}
