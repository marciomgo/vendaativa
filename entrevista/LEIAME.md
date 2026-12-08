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

## Limites de gasto

Em `lib/roteiro.js`, no bloco `LIMITES`:
- no máximo 3 conversas novas por dia do mesmo aparelho/internet;
- cada conversa termina sozinha depois de 30 respostas (a IA encerra antes disso quando o roteiro acaba);
- cada resposta da pessoa tem até 2.000 letras, e cada resposta da IA é curta.

Além disso, coloque um teto mensal na Anthropic: em console.anthropic.com, *Settings → Limits*, defina um limite de gasto (ex.: US$ 10). Se chegar nele, a API para e não cobra mais nada.

## Mudar o roteiro

Tudo fica em `lib/roteiro.js`: as perguntas, o tom, o texto que descreve o jogo e o formato do resumo.

## Custo

Usa o Claude Haiku 5.5, o modelo mais barato. Cada entrevista completa custa em torno de US$ 0,02 (uns 10 a 15 centavos de real). Com US$ 5 de crédito dá para centenas de entrevistas. Vercel e Upstash ficam no plano grátis para este volume.

A assinatura do Claude (claude.ai) não cobre o uso por outras pessoas num site seu: por isso a chave da API é separada.

## Usar o domínio do seu site (Wix)

Em vez do endereço `.vercel.app`, dá para usar algo como `entrevista.seusite.com.br`: na Vercel, em *Settings → Domains*, adicione o subdomínio; ela mostra um registro CNAME, que você cria no Wix em *Domínios → Gerenciar registros DNS*. Não coloque a página dentro do Wix como "embed": o microfone costuma ser bloqueado dentro de embeds.

## Testar no computador (opcional)

```
npm install
MODO_TESTE=1 PAINEL_SENHA=teste node dev-server.mjs
```
`MODO_TESTE=1` usa respostas falsas e não gasta nada. Sem ele, use `ANTHROPIC_API_KEY=...` para conversar com o Claude de verdade.

## Ligação com o teste do jogo

Cada entrevista ganha um código de 6 letras. Quando a pessoa topa testar, a IA manda o link `https://jogo.meuguiaoutdoor.com.br/?t=CODIGO`. O jogo envia o resultado e a pesquisa pós-jogo para `/api/teste`, e o painel mostra tudo na mesma ficha ("🎮 jogou").
O jogo já está preparado para isso (PR no repositório `sitemeuguiaoutdoor`) e manda os dados para `https://entrevista.meuguiaoutdoor.com.br/api/teste`. Por isso, **coloque esta página nesse endereço**: na Vercel, em *Settings → Domains*, adicione `entrevista.meuguiaoutdoor.com.br`, e no Wix (*Domínios → Gerenciar registros DNS*) crie o registro CNAME que a Vercel mostrar.
