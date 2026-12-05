/*
  ARQUIVO DE DADOS DO MENU: edite aqui para mudar atividades, preços e fotos.

  Fonte: site do parque parceiro www.raft.com.br (Raft Adventure Park, Três Coroas/RS),
  consultado em 05/12/2026. Preços são os "a partir de" por pessoa (adulto) publicados lá.

  Campos de cada item:
    id          identificador único (sem espaços)
    categoria   "pacote" | "aventura" | "alimentacao" | "ingresso"
    nome        nome exibido no cartão
    resumo      descrição curta
    duracao     texto livre (ex.: "Aprox. 1 h")
    dias        dias em que acontece
    preco       número em reais (adulto, por pessoa). Use null para "sob consulta".
    precoDe     (opcional) preço "de" riscado, em promoções
    obs         (opcional) observações: preço infantil, restrições etc.
    inclui      (só pacotes) lista de ids de itens que o pacote já inclui
    foto        endereço da imagem (hoje usando as fotos do site do parque)
    link        página do item no site do parque
    suposicao   (opcional) o que NÃO está confirmado; aparece com um aviso no cartão
*/
const FOTO = "https://www.raft.com.br/images/entity/entity-258/product/";
const LINK = "https://www.raft.com.br/servicos/";

window.PARQUE = {
  nome: "Raft Adventure Park",
  cidade: "Três Coroas / RS",
  whatsapp: "(51) 99613-9232",
};

window.ATIVIDADES = [
  // ---------- PACOTES ----------
  {
    id: "pacote-classica",
    categoria: "pacote",
    nome: "Pacote Aventura Clássica",
    resumo: "Rafting + Tirolesa + Almoço + Entrada no Park.",
    duracao: "Dia inteiro",
    dias: "Qua a Dom",
    preco: 195,
    precoDe: 220,
    inclui: ["rafting", "tirolesa", "almoco", "entrada"],
    foto: FOTO + "product-23775/photo/capa/3.webp",
    link: LINK + "aventuras/pacote-aventura-classica",
  },
  {
    id: "pacote-360",
    categoria: "pacote",
    nome: "Pacote Aventura 360",
    resumo: "Um dia completo: Rafting, Tirolesa, Arvorismo, Tiro ao Alvo, Arco e Flecha e Stand Up, com almoço e entrada no Park.",
    duracao: "Dia inteiro",
    dias: "Qua a Dom",
    preco: 279,
    precoDe: 325,
    obs: "Crianças de 6 a 10 anos: R$ 249, com Aquaball Kids incluso.",
    inclui: ["rafting", "tirolesa", "arvorismo", "tiro-ao-alvo", "arco-e-flecha", "stand-up", "almoco", "entrada"],
    foto: FOTO + "product-23776/photo/capa/1.webp",
    link: LINK + "aventuras/pacote-aventura-360",
    suposicao: "O que está incluso veio da descrição do pacote; a lista curta do site mostra só Rafting, Arvorismo, Tiro ao Alvo e Entrada. Confirmar com o parque.",
  },

  // ---------- AVENTURAS ----------
  {
    id: "rafting",
    categoria: "aventura",
    nome: "Rafting",
    resumo: "Descida de bote pelas corredeiras de águas cristalinas, com surfe de bote, pulo da pedra e toboágua natural.",
    duracao: "Aprox. 1 h",
    dias: "Qua a Dom",
    preco: 100,
    obs: "Criança de 5 a 10 anos: R$ 70.",
    foto: FOTO + "product-23557/photo/capa/1.webp",
    link: LINK + "aventuras/rafting",
  },
  {
    id: "rafting-noturno",
    categoria: "aventura",
    nome: "Rafting Noturno",
    resumo: "O mesmo percurso de 7 km no Rio Paranhana, à luz da lua.",
    duracao: "Aprox. 2 h",
    dias: "Sábado",
    preco: 150,
    obs: "Somente maiores de 12 anos. Mínimo de 10 participantes.",
    foto: FOTO + "product-23656/photo/capa/cb47c-noturno.webp",
    link: LINK + "aventuras/rafting-noturno",
  },
  {
    id: "tirolesa",
    categoria: "aventura",
    nome: "Tirolesa",
    resumo: "Cerca de 1.200 m de voo sobre a mata nativa, em duas etapas.",
    duracao: "Aprox. 1 h",
    dias: "Qua a Dom",
    preco: 40,
    foto: FOTO + "product-23558/photo/capa/3.webp",
    link: LINK + "aventuras/tirolesa",
  },
  {
    id: "quadriciclo",
    categoria: "aventura",
    nome: "Quadriciclo",
    resumo: "Percurso de cerca de 3 km com treinamento, guia, capacete e seguro.",
    duracao: "Aprox. 30 min",
    dias: "Qua a Dom",
    preco: 190,
    foto: FOTO + "product-23556/photo/capa/1.webp",
    link: LINK + "aventuras/quadriciclo",
  },
  {
    id: "arvorismo",
    categoria: "aventura",
    nome: "Arvorismo",
    resumo: "10 obstáculos suspensos na copa das árvores, atravessando o Rio Paranhana.",
    duracao: "Aprox. 30 min",
    dias: "Qua a Dom",
    preco: 40,
    obs: "Peso máximo 100 kg. Altura mínima recomendada 1,30 m.",
    foto: FOTO + "product-23657/photo/capa/1.webp",
    link: LINK + "aventuras/arvorismo",
  },
  {
    id: "paintball",
    categoria: "aventura",
    nome: "Paintball",
    resumo: "Jogo de estratégia em equipe, com 100 tiros por pessoa.",
    duracao: "Aprox. 1 h",
    dias: "Qua a Dom",
    preco: 50,
    foto: FOTO + "product-23559/photo/capa/1.webp",
    link: LINK + "aventuras/paintball",
  },
  {
    id: "tiro-ao-alvo",
    categoria: "aventura",
    nome: "Tiro ao Alvo",
    resumo: "30 tiros com arma de paintball em alvos parados.",
    duracao: "Aprox. 45 min",
    dias: "Qua a Dom",
    preco: 20,
    foto: FOTO + "product-23658/photo/capa/800x530-3.webp",
    link: LINK + "aventuras/tiro-ao-alvo",
  },
  {
    id: "arco-e-flecha",
    categoria: "aventura",
    nome: "Arco e Flecha",
    resumo: "Desafio de pontaria para adultos e crianças.",
    duracao: "15 min",
    dias: "Qua a Dom",
    preco: 25,
    foto: FOTO + "product-23655/photo/capa/bb8bc-_i5a3209.webp",
    link: LINK + "aventuras/arco-e-flecha",
  },
  {
    id: "stand-up",
    categoria: "aventura",
    nome: "Stand Up Paddle",
    resumo: "Remada tranquila no lago, em meio à natureza.",
    duracao: "Aprox. 15 min",
    dias: "Qua a Dom",
    preco: 25,
    obs: "Peso máximo 100 kg. Criança pode dividir a prancha com um adulto (soma até 100 kg).",
    foto: FOTO + "product-23607/photo/capa/5-1.webp",
    link: LINK + "aventuras/stand-up",
  },
  {
    id: "aquaball-kids",
    categoria: "aventura",
    nome: "Aquaball Kids",
    resumo: "A criança entra numa grande bolha e tenta ficar de pé sobre o lago.",
    duracao: "10 a 15 min",
    dias: "Qua a Dom",
    preco: 40,
    obs: "Para crianças. Peso máximo 60 kg.",
    foto: FOTO + "product-23654/photo/capa/1caa6-a1.webp",
    link: LINK + "aventuras/aquaball-kids",
  },

  // ---------- ALIMENTAÇÃO ----------
  {
    id: "almoco",
    categoria: "alimentacao",
    nome: "Almoço no Restaurante",
    resumo: "Almoço no restaurante do parque.",
    duracao: "",
    dias: "Qua a Dom",
    preco: 60,
    obs: "Criança de 6 a 10 anos: R$ 30. Menores de 5 anos não pagam.",
    foto: FOTO + "product-23738/photo/capa/95e55-whatsapp-image-2026-02-26-at-12.15.49-2-.webp",
    link: LINK + "restaurante/restaurante",
  },
  {
    id: "cafe",
    categoria: "alimentacao",
    nome: "Café da manhã ou da tarde",
    resumo: "Outras refeições para o grupo, combinadas com o parque.",
    duracao: "",
    dias: "Qua a Dom",
    preco: null,
    foto: FOTO + "product-23738/photo/e4089-whatsapp-image-2026-02-26-at-12.15.49-1-.webp",
    link: LINK + "restaurante/restaurante",
    suposicao: "Preço não publicado no site: sob consulta. Não entra no total.",
  },

  // ---------- INGRESSO ----------
  {
    id: "entrada",
    categoria: "ingresso",
    nome: "Entrada no Park",
    resumo: "Ingresso de acesso ao parque. As atividades avulsas não incluem a entrada.",
    duracao: "",
    dias: "Qua a Dom",
    preco: 20,
    obs: "Já vem incluída nos pacotes.",
    foto: FOTO + "product-23738/photo/23670-whatsapp-image-2026-02-26-at-12.15.45.webp",
    link: LINK + "aventuras/rafting-noturno",
    suposicao: "O valor de R$ 20 aparece só na página do Rafting Noturno. O site diz que, com almoço reservado, a entrada 'poderá ser isenta'; aqui ela continua sendo cobrada até o parque confirmar.",
  },
];
