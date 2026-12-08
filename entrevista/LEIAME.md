# Entrevista com pais (chat com IA)

Página de chat em que o Claude entrevista pais e mães seguindo o roteiro do Dia 3 (estilo *The Mom Test*). A pessoa responde por texto ou falando (botão 🎤). Cada conversa fica salva com um resumo, e você vê tudo no painel.

- Link para mandar: `https://SEU-SITE.vercel.app`
- Para saber de onde veio a pessoa, acrescente `?de=` no link. Ex.: `https://SEU-SITE.vercel.app/?de=academia-centro`
- Painel: `https://SEU-SITE.vercel.app/painel` (pede a senha que você criar)

## Colocar no ar (uns 15 minutos, uma vez só)

1. **Chave do Claude.** Entre em https://console.anthropic.com, crie a conta, coloque créditos (US$ 5 dá para começar) e, em *API Keys*, crie uma chave. Copie (começa com `sk-ant-`).
2. **Vercel.** Entre em https://vercel.com com a sua conta do GitHub. Clique em *Add New → Project*, escolha o repositório `vendaativa`.
   - Em **Root Directory**, escolha a pasta `entrevista`.
   - Em **Environment Variables**, adicione:
     - `ANTHROPIC_API_KEY` = a chave do passo 1
     - `PAINEL_SENHA` = uma senha que você inventar para o painel
   - Clique em *Deploy*.
3. **Banco para guardar as conversas.** No projeto da Vercel, abra a aba *Storage* → *Create Database* → **Upstash (Redis)** → plano grátis → *Connect* ao projeto. Depois vá em *Deployments* e clique em *Redeploy* para ele passar a usar o banco.
4. Abra o link, faça uma entrevista de teste e confira no `/painel`.

## Mudar o roteiro

Tudo fica em `lib/roteiro.js`: as perguntas, o tom, o texto que descreve o jogo e o formato do resumo.

## Custo

Cada entrevista completa custa em torno de US$ 0,30 a 0,80 na conta da Anthropic (algo como R$ 2 a 5). Vercel e Upstash ficam no plano grátis para este volume.

## Testar no computador (opcional)

```
npm install
MODO_TESTE=1 PAINEL_SENHA=teste node dev-server.mjs
```
`MODO_TESTE=1` usa respostas falsas e não gasta nada. Sem ele, use `ANTHROPIC_API_KEY=...` para conversar com o Claude de verdade.
