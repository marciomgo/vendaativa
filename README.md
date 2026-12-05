# Venda Ativa

Sistema de **inscrição individual para grupos** (academias, empresas, escolas, igrejas e outros) que visitam o parque.

## Como funciona

1. **O parque cria a ficha do grupo** (nome do grupo, responsável, data da visita) e recebe um link de inscrição.
2. **O responsável compartilha o link** com os participantes (WhatsApp, e-mail etc.).
3. **Cada pessoa se inscreve sozinha**: informa seus dados e escolhe o seu próprio mix de serviços e produtos do parque (atividades, alimentação, ingressos, extras).
4. **Cada pessoa paga a sua parte** online, via **Asaas** (Pix, cartão ou boleto).
5. **Tudo fica organizado na ficha do grupo**: quem se inscreveu, o que cada um escolheu, quem já pagou e o total do grupo.

## Pagamentos

- As cobranças são feitas na conta Asaas do parque.
- A comissão é repassada automaticamente usando o **split de pagamento** do Asaas.

## Status

Projeto em fase inicial (MVP). O sistema ainda não foi construído.

## Menu de atividades (primeira peça)

Página em `docs/` onde a pessoa vê as atividades do parque, escolhe o seu mix e vê o total. Ainda sem login e sem pagamento.

- **Para ver:** abra `docs/index.html` no navegador (ou publique a pasta `docs/` no GitHub Pages).
- **Para editar atividades, preços e fotos:** mude só o arquivo `docs/atividades.js`. Cada item tem nome, resumo, duração, dias, preço e foto.
- Itens com ⚠ têm informação que ainda precisa ser confirmada com o parque.
- Dados levantados em www.raft.com.br em 05/12/2026. As fotos são carregadas do site do parque.
