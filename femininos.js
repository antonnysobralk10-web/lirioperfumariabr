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
    parcelas: "10x de R$ 24,09",
    preco: "R$ 240,90",
    imagem: "https://i.postimg.cc/YLxdBm8F/sabah-al-ward-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Rose Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 32,69",
    preco: "R$ 326,90",
    imagem: "https://i.postimg.cc/T5ctvWQf/fakhar-rose-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 31,69",
    preco: "R$ 316,90",
    imagem: "https://i.postimg.cc/3WH77599/yara-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Watani Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 26,69",
    preco: "R$ 266,90",
    imagem: "https://i.postimg.cc/CdVYYTJ4/watani-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LANCÔME",
    nome: "La Vie Est Belle Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 58,39",
    preco: "R$ 583,90",
    imagem: "https://i.postimg.cc/SYGgbzVR/la-vie-est-belle-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "Good Girl Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 55,09",
    preco: "R$ 550,90",
    imagem: "https://i.postimg.cc/ZvLwzyjT/good-girl-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CICLO COSMÉTICOS",
    nome: "Kiss Deo Colônia - Perfume Feminino 100ml",
    parcelas: "10x de R$ 12,19",
    preco: "R$ 121,90",
    imagem: "https://i.postimg.cc/kRyTPtw5/kiss-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Durrat Al Aroos Eau de Parfum - Perfume Feminino 85ml",
    parcelas: "10x de R$ 31,69",
    preco: "R$ 316,90",
    imagem: "https://i.postimg.cc/dZ95cTnK/durrat-al-aroos-85ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "MAISON ALHAMBRA",
    nome: "Delilah Pour Femme Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 30,09",
    preco: "R$ 300,90",
    imagem: "https://i.postimg.cc/QKqfZWm2/delilah-pour-femme-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "212 VIP Rosé Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 56,69",
    preco: "R$ 566,90",
    imagem: "https://i.postimg.cc/BP3mzCTd/212-vip-rose-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "BRITNEY SPEARS",
    nome: "Fantasy Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 39,49",
    preco: "R$ 394,90",
    imagem: "https://i.postimg.cc/QKqfZWSD/fantasy-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "SAINT LAURENT",
    nome: "Libre Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 70,09",
    preco: "R$ 700,90",
    imagem: "https://i.postimg.cc/1VKv1NMg/libre-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JEAN PAUL GAULTIER",
    nome: "Scandal Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 61,69",
    preco: "R$ 616,90",
    imagem: "https://i.postimg.cc/7JNKrTX2/scandal-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CHANEL",
    nome: "Coco Mademoiselle Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 185,09",
    preco: "R$ 1.850,90",
    imagem: "https://i.postimg.cc/bSRmf2gW/coco-mademoiselle-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Candy Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 31,69",
    preco: "R$ 316,90",
    imagem: "https://i.postimg.cc/14ZPPhMJ/yara-candy-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Miss Dream Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/Wq75cJSJ/miss-dream-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "PRADA",
    nome: "Paradoxe Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 76,69",
    preco: "R$ 766,90",
    imagem: "https://i.postimg.cc/Wq75cJSq/paradoxe-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CICLO COSMÉTICOS",
    nome: "Hello Hello! by Nah Cardoso Deo Colônia - Perfume Feminino 100ml",
    parcelas: "10x de R$ 10,89",
    preco: "R$ 108,90",
    imagem: "https://i.postimg.cc/y3TLCSn1/hello-hello-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CICLO COSMÉTICOS",
    nome: "Kiss Me More Deo Colônia - Perfume Feminino 100ml",
    parcelas: "10x de R$ 10,89",
    preco: "R$ 108,90",
    imagem: "https://i.postimg.cc/64hMxGz3/kiss-me-more-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Her Choice for Women Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/LgVxFZv4/her-choice-for-women-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "DOLCE & GABBANA",
    nome: "Light Blue Eau de Toilette - Perfume Feminino 50ml",
    parcelas: "10x de R$ 81,69",
    preco: "R$ 816,90",
    imagem: "https://i.postimg.cc/JHQpCBKD/light-blue-50ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Dalal Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 66,69",
    preco: "R$ 666,90",
    imagem: "https://i.postimg.cc/64KMPhVt/dalal-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Atheeri Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 64,99",
    preco: "R$ 649,90",
    imagem: "https://i.postimg.cc/hQn2Y08g/atheeri-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JEAN PAUL GAULTIER",
    nome: "Scandal Le Parfum Eau de Parfum Intense - Perfume Feminino 30ml",
    parcelas: "10x de R$ 65,09",
    preco: "R$ 650,90",
    imagem: "https://i.postimg.cc/ctcFG8TY/scandal-le-parfum-30ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "GABRIELA SABATINI",
    nome: "Gabriela Sabatini Eau de Toilette - Perfume Feminino 60ml",
    parcelas: "10x de R$ 23,39",
    preco: "R$ 233,90",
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

    /* Fotos e descrição para a janela de detalhe */
    card.dataset.fotos = (produto.fotos || [produto.imagem]).join("|");
    if (produto.descricao) card.dataset.descricao = produto.descricao;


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
