// Guarda as entrevistas no Upstash Redis (o banco grátis que a Vercel liga com 2 cliques).
// Sem banco configurado, guarda só na memória (serve para testar no computador).

const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const memoria = new Map();

export const bancoConfigurado = Boolean(URL && TOKEN);

async function redis(cmd) {
  const r = await fetch(URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error("Redis: " + j.error);
  return j.result;
}

export async function salvar(ent) {
  if (!bancoConfigurado) { memoria.set(ent.id, structuredClone(ent)); return; }
  await redis(["SET", `entrevista:${ent.id}`, JSON.stringify(ent)]);
  await redis(["ZADD", "entrevistas", String(ent.criado), ent.id]);
}

export async function carregar(id) {
  if (!bancoConfigurado) return memoria.has(id) ? structuredClone(memoria.get(id)) : null;
  const v = await redis(["GET", `entrevista:${id}`]);
  return v ? JSON.parse(v) : null;
}

export async function listar() {
  if (!bancoConfigurado) return [...memoria.values()].sort((a, b) => b.criado - a.criado);
  const ids = await redis(["ZRANGE", "entrevistas", "0", "-1", "REV"]);
  if (!ids || !ids.length) return [];
  const vals = await redis(["MGET", ...ids.map((i) => `entrevista:${i}`)]);
  return vals.filter(Boolean).map((v) => JSON.parse(v));
}

// Contador que zera sozinho (ex.: conversas por dia). Devolve o novo valor.
const contadores = new Map();
export async function contar(chave, segundos) {
  if (!bancoConfigurado) {
    const agora = Date.now(), c = contadores.get(chave);
    const v = c && c.expira > agora ? c.v + 1 : 1;
    contadores.set(chave, { v, expira: c && c.expira > agora ? c.expira : agora + segundos * 1000 });
    return v;
  }
  const v = await redis(["INCR", chave]);
  if (v === 1) await redis(["EXPIRE", chave, String(segundos)]);
  return v;
}

// Código curto do teste do jogo -> id da entrevista
const codigos = new Map();
export async function ligarCodigo(codigo, id) {
  if (!bancoConfigurado) { codigos.set(codigo, id); return; }
  await redis(["SET", `codigo:${codigo}`, id]);
}
export async function idDoCodigo(codigo) {
  if (!bancoConfigurado) return codigos.get(codigo) || null;
  return await redis(["GET", `codigo:${codigo}`]);
}
