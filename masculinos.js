/* ==========================================
   LÍRIO PERFUMARIA — SEÇÃO PERFUMES MASCULINOS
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

const produtosMasculinos = [
  {
    marca: "LATTAFA",
    nome: "Asad Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 30,69",
    preco: "R$ 306,90",
    imagem: "https://i.postimg.cc/S2btbVS0/asad-lattafa-eau-de-parfum-sem-fundo-ec2275dd8e23c6853c17601156909044-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Asad Bourbon Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 45,89",
    preco: "R$ 458,90",
    imagem: "https://i.postimg.cc/zbYPYpJp/asad-bourbon-lattafa-eau-de-parfum-sem-fundo-b43083847fe61779d017601161099213-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ARMAF",
    nome: "Club de Nuit Intense for Men Eau de Toilette - Perfume Masculino 105ml",
    parcelas: "10x de R$ 45,09",
    preco: "R$ 450,90",
    imagem: "https://i.postimg.cc/sQC0CKVT/club-de-nuit-intense-man-armaf-1-410d865070423cceac17602293249541-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "FERRARI",
    nome: "Ferrari Black Eau de Toilette - Perfume Masculino 125ml",
    parcelas: "10x de R$ 32,59",
    preco: "R$ 325,90",
    imagem: "https://i.postimg.cc/k6pr3Kps/ferrari-black-eau-de-toilette-sem-fundo-ac09d81b1cb92b97a617602033847332-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Black Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 31,69",
    preco: "R$ 316,90",
    imagem: "https://i.postimg.cc/m1bXtD1C/fakhar-black-lattafa-eau-de-parfum-sem-fundo-19a02f072a56847ece17601160420160-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "212 VIP Black Eau de Parfum - Perfume Masculino 50ml",
    parcelas: "10x de R$ 65,09",
    preco: "R$ 650,90",
    imagem: "https://i.postimg.cc/BLVW9HVc/212-vip-black-carolina-herrera-eau-de-parfum-2-50e5f13811f62e2f0817758509142150-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JACQUES BOGART",
    nome: "Silver Scent Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 33,09",
    preco: "R$ 330,90",
    imagem: "https://i.postimg.cc/YjwkkK8N/silver-scent-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Musamam White Intense Eau de Parfum - Perfume Unissex 100ml",
    parcelas: "10x de R$ 56,49",
    preco: "R$ 564,90",
    imagem: "https://i.postimg.cc/sGV6vXGS/musamam-white-intense-lattafa-sem-fundo-2cc178009ed63f3ef517601159018691-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Gold Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 31,69",
    preco: "R$ 316,90",
    imagem: "https://i.postimg.cc/jw63xN2X/fakhar-gold-lattafa-eau-de-parfum-sem-fundo-c69489b0dbf46720aa17601119101221-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "RABANNE",
    nome: "1 Million Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 71,69",
    preco: "R$ 716,90",
    imagem: "https://i.postimg.cc/hQn2Y0L3/1-million-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Asad Elixir Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 40,09",
    preco: "R$ 400,90",
    imagem: "https://i.postimg.cc/T5xtscj6/asad-elixir-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "RABANNE",
    nome: "1 Million Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 77,19",
    preco: "R$ 771,90",
    imagem: "https://i.postimg.cc/WqV5y7mL/1-million-parfum-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JACQUES BOGART",
    nome: "Silver Scent Intense Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 33,09",
    preco: "R$ 330,90",
    imagem: "https://i.postimg.cc/VrVyQnVZ/silver-scent-intense-jacques-bogart-eau-de-toilette-cfb8375f679d30ef4917690316676665-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "RABANNE",
    nome: "Invictus Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 71,69",
    preco: "R$ 716,90",
    imagem: "https://i.postimg.cc/2Lx0NBT8/invictus-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AZZARO",
    nome: "Azzaro Pour Homme 100ml",
    parcelas: "10x de R$ 48,39",
    preco: "R$ 483,90",
    imagem: "https://i.postimg.cc/hQzkSvk3/azzaro-pour-homme-eau-de-toilette-1-d1b365c8ddfa61ecb317602424488661-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "SAINT LAURENT",
    nome: "MYSLF Eau de Parfum - Perfume Masculino 60ml",
    parcelas: "10x de R$ 91,69",
    preco: "R$ 916,90",
    imagem: "https://i.postimg.cc/MfMCWHC4/myslf-eau-de-parfum-0a078269c39924e2dc17612582845830-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "MAISON ALHAMBRA",
    nome: "Salvo Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 35,79",
    preco: "R$ 357,90",
    imagem: "https://i.postimg.cc/wy54qJML/f8968a2188783fac00a4f459ba0b346b-c124e2c2a7cc994bf417702891052037-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Wazeer Al Noble Eau de Parfum - Perfume Unissex 100ml",
    parcelas: "10x de R$ 35,09",
    preco: "R$ 350,90",
    imagem: "https://i.postimg.cc/ThXGGMQ9/wazeer-al-noble-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "212 VIP Men Eau de Toilette - Perfume Masculino 50ml",
    parcelas: "10x de R$ 70,69",
    preco: "R$ 706,90",
    imagem: "https://i.postimg.cc/FkvT6xyw/212-vip-men-50ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Extreme Story Eau de Toilette - Perfume Masculino 75ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/q6G1HCQV/extreme-story-75ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Brave Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/8fbZgr4x/brave-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "JEAN PAUL GAULTIER",
    nome: "Le Male Le Parfum Eau de Parfum Intense - Perfume Masculino 125ml",
    parcelas: "10x de R$ 108,39",
    preco: "R$ 1.083,90",
    imagem: "https://i.postimg.cc/1VKv1NM4/le-male-le-parfum-125ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "PARIS ELYSEES",
    nome: "Billion Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/K3b0W57b/billion-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "212 Men Eau de Toilette - Perfume Masculino 50ml",
    parcelas: "10x de R$ 63,59",
    preco: "R$ 635,90",
    imagem: "https://i.postimg.cc/hQn2Y0L6/212-men-50ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Cash Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/hQ02R7sw/cash-100ml.webp",
    link: "LINK_DO_PRODUTO"
  }
];


/* ==========================================
   IDENTIFICAR ELEMENTOS DO HTML
========================================== */



/* ==========================================
   CARREGAR PRODUTOS
========================================== */

function carregarProdutosMasculinos() {

  var listaProdutosMasculinos =
    document.getElementById("lista-produtos-masculinos");

  var tituloProdutosMasculinos =
    document.getElementById("titulo-produtos-masculinos");

  if (tituloProdutosMasculinos) {
    tituloProdutosMasculinos.textContent = "PERFUMES MASCULINOS";
  }

  if (!listaProdutosMasculinos) return;

  listaProdutosMasculinos.innerHTML = "";

  produtosMasculinos.forEach(produto => {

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

    listaProdutosMasculinos.appendChild(card);

  });

}


/* ==========================================
   INICIALIZAR SEÇÃO
========================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", carregarProdutosMasculinos);
} else {
  carregarProdutosMasculinos();
}
