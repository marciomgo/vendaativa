// Lógica do menu de escolha. Os dados ficam em atividades.js.
(function () {
  const itens = window.ATIVIDADES;
  const porId = Object.fromEntries(itens.map((i) => [i.id, i]));
  const CHAVE = "vendaativa-escolhas";

  let escolhidos = new Set(JSON.parse(localStorage.getItem(CHAVE) || "[]").filter((id) => porId[id]));

  const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  document.getElementById("nome-parque").textContent = window.PARQUE.nome;

  // Pacote escolhido (só um por pessoa)
  const pacoteAtual = () => itens.find((i) => i.categoria === "pacote" && escolhidos.has(i.id));

  function alternar(id) {
    const item = porId[id];
    const pacote = pacoteAtual();
    if (pacote && pacote.inclui.includes(id)) return; // já incluso, não clica
    if (escolhidos.has(id)) {
      escolhidos.delete(id);
    } else {
      if (item.categoria === "pacote") {
        // troca de pacote e tira os avulsos que o novo pacote já cobre
        itens.filter((i) => i.categoria === "pacote").forEach((p) => escolhidos.delete(p.id));
        item.inclui.forEach((inc) => escolhidos.delete(inc));
      }
      escolhidos.add(id);
    }
    salvarEAtualizar();
  }

  function salvarEAtualizar() {
    localStorage.setItem(CHAVE, JSON.stringify([...escolhidos]));
    desenharCartoes();
    desenharResumo();
  }

  function cartao(item) {
    const pacote = pacoteAtual();
    const incluso = pacote && pacote.inclui.includes(item.id);
    const marcado = escolhidos.has(item.id) || incluso;

    const el = document.createElement("article");
    el.className = "cartao" + (marcado ? " marcado" : "") + (incluso ? " incluso" : "");
    el.tabIndex = 0;
    el.setAttribute("role", "checkbox");
    el.setAttribute("aria-checked", marcado ? "true" : "false");
    if (incluso) el.setAttribute("aria-disabled", "true");

    const preco = item.preco === null
      ? '<span class="preco consulta">Sob consulta</span>'
      : `<span class="preco">${item.precoDe ? `<s>${reais(item.precoDe)}</s> ` : ""}${reais(item.preco)}</span>`;

    const info = [item.duracao, item.dias].filter(Boolean).join(" · ");

    el.innerHTML = `
      <div class="foto" style="--img:url('${item.foto}')">
        ${item.precoDe ? `<span class="tag-oferta">-${Math.round(100 - (item.preco / item.precoDe) * 100)}%</span>` : ""}
        <span class="check" aria-hidden="true">✓</span>
      </div>
      <div class="texto">
        <h3>${item.nome}${item.suposicao ? ' <span class="aviso-mini" title="Informação a confirmar">⚠</span>' : ""}</h3>
        <p class="info">${info}</p>
        <p class="resumo-txt">${item.resumo}</p>
        ${item.obs ? `<p class="obs">${item.obs}</p>` : ""}
        ${item.suposicao ? `<p class="suposicao">⚠ A confirmar: ${item.suposicao}</p>` : ""}
        <div class="linha-preco">
          ${preco}
          <span class="acao">${incluso ? "Incluso no pacote" : marcado ? "Escolhido" : "Escolher"}</span>
        </div>
        <a class="mais" href="${item.link}" target="_blank" rel="noopener">Ver no site do parque</a>
      </div>`;

    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      alternar(item.id);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); alternar(item.id); }
    });
    return el;
  }

  function desenharCartoes() {
    document.querySelectorAll(".grade").forEach((grade) => {
      grade.replaceChildren(...itens.filter((i) => i.categoria === grade.dataset.categoria).map(cartao));
    });
  }

  // Linhas do resumo, já com a entrada no parque quando precisa
  function linhasDoResumo() {
    const pacote = pacoteAtual();
    const linhas = itens.filter((i) => escolhidos.has(i.id) && i.categoria !== "ingresso")
      .map((i) => ({ item: i, valor: i.preco }));
    if (linhas.length && !pacote && porId.entrada) {
      linhas.push({ item: porId.entrada, valor: porId.entrada.preco, auto: true });
    }
    return linhas;
  }

  function desenharResumo() {
    const linhas = linhasDoResumo();
    const total = linhas.reduce((s, l) => s + (l.valor || 0), 0);
    const lista = document.getElementById("resumo-lista");

    if (!linhas.length) {
      lista.innerHTML = '<li class="vazio">Toque nos cartões para escolher suas atividades.</li>';
    } else {
      lista.replaceChildren(...linhas.map((l) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <span>${l.item.nome}${l.auto ? '<small>obrigatória sem pacote</small>' : ""}</span>
          <span class="valor">${l.valor === null ? "a consultar" : reais(l.valor)}</span>
          ${l.auto ? "" : `<button type="button" class="tirar" aria-label="Tirar ${l.item.nome}">×</button>`}`;
        const b = li.querySelector(".tirar");
        if (b) b.addEventListener("click", () => alternar(l.item.id));
        return li;
      }));
    }

    const qtd = linhas.filter((l) => !l.auto).length;
    document.getElementById("total").textContent = reais(total);
    document.getElementById("barra-total").textContent = reais(total);
    document.getElementById("barra-qtd").textContent = qtd === 1 ? "1 item" : `${qtd} itens`;

    const pacote = pacoteAtual();
    const nota = [];
    if (pacote) nota.push(`O ${pacote.nome} já inclui entrada no parque.`);
    if (linhas.some((l) => l.valor === null)) nota.push("Itens sob consulta não entram no total.");
    nota.push("Valores de adulto. Preço infantil é ajustado na inscrição.");
    document.getElementById("resumo-nota").textContent = nota.join(" ");
  }

  // Barra do resumo no celular: abre e fecha a lista
  const barra = document.getElementById("resumo-barra");
  barra.addEventListener("click", () => {
    const aberto = document.getElementById("resumo").classList.toggle("aberto");
    barra.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  document.getElementById("limpar").addEventListener("click", () => {
    escolhidos = new Set();
    salvarEAtualizar();
  });

  desenharCartoes();
  desenharResumo();
})();
