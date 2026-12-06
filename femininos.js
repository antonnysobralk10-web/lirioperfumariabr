/* ==========================================
   LÍRIO PERFUMARIA — SEÇÃO PERFUMES FEMININOS
========================================== */

/* ==========================================
   WHATSAPP DA LOJA — BOTÃO "VER MAIS"
   TROQUE O NÚMERO ABAIXO PELO NÚMERO DA LÍRIO
   Formato: código do país + DDD + número, só dígitos
   Exemplo: 5591985033038
   (é o mesmo número usado pelo botão Comprar)
========================================== */

var WHATSAPP_NUMERO = (typeof WHATSAPP_NUMERO === "undefined")
    ? "5591985033038"
    : WHATSAPP_NUMERO;



/* ==========================================
   CADASTRO DOS PERFUMES
   ADICIONE, EDITE OU REMOVA PRODUTOS AQUI
========================================== */

const produtosFemininos = [
  {
    marca: "AL WATANIAH",
    nome: "Sabah Al Ward Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 32,99",
    preco: "R$ 329,90",
    imagem: "https://i.postimg.cc/YLxdBm8F/sabah-al-ward-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Rose Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 39,89",
    preco: "R$ 398,90",
    imagem: "https://i.postimg.cc/T5ctvWQf/fakhar-rose-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/3WH77599/yara-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Watani Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 33,99",
    preco: "R$ 339,90",
    imagem: "https://i.postimg.cc/CdVYYTJ4/watani-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LANCÔME",
    nome: "La Vie Est Belle Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 49,89",
    preco: "R$ 498,90",
    imagem: "https://i.postimg.cc/SYGgbzVR/la-vie-est-belle-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "Good Girl Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 53,99",
    preco: "R$ 539,90",
    imagem: "https://i.postimg.cc/ZvLwzyjT/good-girl-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CICLO COSMÉTICOS",
    nome: "Kiss Deo Colônia - Perfume Feminino 100ml",
    parcelas: "10x de R$ 8,99",
    preco: "R$ 89,90",
    imagem: "https://i.postimg.cc/kRyTPtw5/kiss-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Durrat Al Aroos Eau de Parfum - Perfume Feminino 85ml",
    parcelas: "10x de R$ 31,99",
    preco: "R$ 319,90",
    imagem: "https://i.postimg.cc/dZ95cTnK/durrat-al-aroos-85ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "MAISON ALHAMBRA",
    nome: "Delilah Pour Femme Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 33,90",
    preco: "R$ 339,00",
    imagem: "https://i.postimg.cc/QKqfZWm2/delilah-pour-femme-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "212 VIP Rosé Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 42,90",
    preco: "R$ 429,00",
    imagem: "https://i.postimg.cc/BP3mzCTd/212-vip-rose-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "BRITNEY SPEARS",
    nome: "Fantasy Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 42,19",
    preco: "R$ 421,90",
    imagem: "https://i.postimg.cc/QKqfZWSD/fantasy-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "SAINT LAURENT",
    nome: "Libre Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 59,89",
    preco: "R$ 598,90",
    imagem: "https://i.postimg.cc/1VKv1NMg/libre-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JEAN PAUL GAULTIER",
    nome: "Scandal Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 46,99",
    preco: "R$ 469,90",
    imagem: "https://i.postimg.cc/7JNKrTX2/scandal-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CHANEL",
    nome: "Coco Mademoiselle Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 136,99",
    preco: "R$ 1369,90",
    imagem: "https://i.postimg.cc/bSRmf2gW/coco-mademoiselle-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Candy Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/14ZPPhMJ/yara-candy-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Miss Dream Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 13,99",
    preco: "R$ 139,90",
    imagem: "https://i.postimg.cc/Wq75cJSJ/miss-dream-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "PRADA",
    nome: "Paradoxe Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 54,99",
    preco: "R$ 549,90",
    imagem: "https://i.postimg.cc/Wq75cJSq/paradoxe-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CICLO COSMÉTICOS",
    nome: "Hello Hello! by Nah Cardoso Deo Colônia - Perfume Feminino 100ml",
    parcelas: "10x de R$ 8,99",
    preco: "R$ 89,90",
    imagem: "https://i.postimg.cc/y3TLCSn1/hello-hello-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CICLO COSMÉTICOS",
    nome: "Kiss Me More Deo Colônia - Perfume Feminino 100ml",
    parcelas: "10x de R$ 8,99",
    preco: "R$ 89,90",
    imagem: "https://i.postimg.cc/64hMxGz3/kiss-me-more-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Her Choice for Women Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 11,99",
    preco: "R$ 119,90",
    imagem: "https://i.postimg.cc/LgVxFZv4/her-choice-for-women-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "DOLCE & GABBANA",
    nome: "Light Blue Eau de Toilette - Perfume Feminino 50ml",
    parcelas: "10x de R$ 59,43",
    preco: "R$ 594,27",
    imagem: "https://i.postimg.cc/JHQpCBKD/light-blue-50ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Dalal Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 49,99",
    preco: "R$ 499,90",
    imagem: "https://i.postimg.cc/64KMPhVt/dalal-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Atheeri Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 59,99",
    preco: "R$ 599,90",
    imagem: "https://i.postimg.cc/hQn2Y08g/atheeri-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JEAN PAUL GAULTIER",
    nome: "Scandal Le Parfum Eau de Parfum Intense - Perfume Feminino 30ml",
    parcelas: "10x de R$ 47,49",
    preco: "R$ 474,90",
    imagem: "https://i.postimg.cc/ctcFG8TY/scandal-le-parfum-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "GABRIELA SABATINI",
    nome: "Gabriela Sabatini Eau de Toilette - Perfume Feminino 60ml",
    parcelas: "10x de R$ 25,99",
    preco: "R$ 259,90",
    imagem: "https://i.postimg.cc/wRkwYsF9/gabriela-sabatini-60ml.webp",
    link: "LINK_DO_PRODUTO"
  }
];


/* ==========================================
   IDENTIFICAR ELEMENTOS DO HTML
========================================== */



/* ==========================================
   CARREGAR PRODUTOS
========================================== */

function carregarProdutosFemininos() {

  var listaProdutosFemininos =
    document.getElementById("lista-produtos-femininos");

  var tituloProdutosFemininos =
    document.getElementById("titulo-produtos-femininos");

  if (tituloProdutosFemininos) {
    tituloProdutosFemininos.textContent = "PERFUMES FEMININOS";
  }

  if (!listaProdutosFemininos) return;

  listaProdutosFemininos.innerHTML = "";

  produtosFemininos.forEach(produto => {

    /* CARD */

    const card = document.createElement("div");

    card.className = "produto-card";


    /* IMAGEM */

    const imagem = document.createElement("img");

    imagem.src = produto.imagem;
    imagem.alt = produto.nome;
    imagem.loading = "lazy";

    imagem.className = "produto-imagem";


    /* BOTÃO VER MAIS */

    const botao = document.createElement("a");

    botao.href =
        "https://wa.me/" + WHATSAPP_NUMERO +
        "?text=" + encodeURIComponent(
            "Olá Lírio, quero finalizar o pedido do perfume " +
            produto.marca + " " + produto.nome +
            " (" + produto.preco + " - " + produto.parcelas + ")."
        );
    botao.target = "_blank";
    botao.rel = "noopener";
    botao.className = "produto-botao";
    botao.textContent = "Comprar";


    /* MARCA */

    const marca = document.createElement("p");

    marca.className = "produto-marca";
    marca.textContent = produto.marca;


    /* NOME */

    const nome = document.createElement("p");

    nome.className = "produto-nome";
    nome.textContent = produto.nome;


    /* PARCELAMENTO */

    const parcelas = document.createElement("p");

    parcelas.className = "produto-parcelas";
    parcelas.textContent = produto.parcelas;


    /* PREÇO */

    const preco = document.createElement("p");

    preco.className = "produto-preco";
    preco.textContent = produto.preco;


    /* MONTAR CARD */

    card.appendChild(imagem);
    card.appendChild(botao);
    card.appendChild(marca);
    card.appendChild(nome);
    card.appendChild(parcelas);
    card.appendChild(preco);


    /* ADICIONAR NA VITRINE */

    listaProdutosFemininos.appendChild(card);

  });

}


/* ==========================================
   INICIALIZAR SEÇÃO
========================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", carregarProdutosFemininos);
} else {
  carregarProdutosFemininos();
}
