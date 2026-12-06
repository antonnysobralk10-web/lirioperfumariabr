/* ==========================================
   LÍRIO PERFUMARIA — SEÇÃO ÁRABES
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

const produtosArabes = [
  {
    marca: "AL WATANIAH",
    nome: "Sabah Al Ward Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 32,99",
    preco: "R$ 329,90",
    imagem: "https://i.postimg.cc/1n1Y1Mmh/sabah-al-ward-sem-fundo-fcbe3e662b270c234e17601216882220-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Asad Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 31,99",
    preco: "R$ 319,90",
    imagem: "https://i.postimg.cc/S2btbVS0/asad-lattafa-eau-de-parfum-sem-fundo-ec2275dd8e23c6853c17601156909044-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Rose Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 39,89",
    preco: "R$ 398,90",
    imagem: "https://i.postimg.cc/bDfFfLzM/fakhar-rose-lattafa-eau-de-parfum-7-741f173b0d6a69557517601162776789-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/JDCdCK1P/perfume-yara-eau-de-parfum-lattafa-100ml-1-bd5734317f6e75f29517603849644488-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Asad Bourbon Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 41,99",
    preco: "R$ 419,90",
    imagem: "https://i.postimg.cc/zbYPYpJp/asad-bourbon-lattafa-eau-de-parfum-sem-fundo-b43083847fe61779d017601161099213-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ARMAF",
    nome: "Club de Nuit Intense for Men Eau de Toilette - Perfume Masculino 105ml",
    parcelas: "10x de R$ 44,92",
    preco: "R$ 449,21",
    imagem: "https://i.postimg.cc/sQC0CKVT/club-de-nuit-intense-man-armaf-1-410d865070423cceac17602293249541-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Watani Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 33,99",
    preco: "R$ 339,90",
    imagem: "https://i.postimg.cc/SYyTJsYD/watani-al-wataniah-eau-de-parfum-sem-fundo-6913662700a399b83817601221799089-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Black Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/m1bXtD1C/fakhar-black-lattafa-eau-de-parfum-sem-fundo-19a02f072a56847ece17601160420160-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Musamam White Intense Eau de Parfum - Perfume Unissex 100ml",
    parcelas: "10x de R$ 48,59",
    preco: "R$ 485,89",
    imagem: "https://i.postimg.cc/sGV6vXGS/musamam-white-intense-lattafa-sem-fundo-2cc178009ed63f3ef517601159018691-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Gold Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 45,99",
    preco: "R$ 459,90",
    imagem: "https://i.postimg.cc/jw63xN2X/fakhar-gold-lattafa-eau-de-parfum-sem-fundo-c69489b0dbf46720aa17601119101221-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Asad Elixir Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 41,99",
    preco: "R$ 419,90",
    imagem: "https://i.postimg.cc/T5xtscj6/asad-elixir-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Durrat Al Aroos Eau de Parfum - Perfume Feminino 85ml",
    parcelas: "10x de R$ 31,99",
    preco: "R$ 319,90",
    imagem: "https://i.postimg.cc/LYkQ9f5V/durrat-al-aroos-al-wataniah-eau-de-parfum-sem-fundo-eced79f506e8d1bfe017601215104407-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "MAISON ALHAMBRA",
    nome: "Delilah Pour Femme Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 33,90",
    preco: "R$ 339,00",
    imagem: "https://i.postimg.cc/G8PgLYtF/delilah-pour-femme-maison-alhambra-eau-de-parfum-2a75d0a761fe26e75a17601196786354-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "MAISON ALHAMBRA",
    nome: "Salvo Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 34,90",
    preco: "R$ 348,95",
    imagem: "https://i.postimg.cc/wy54qJML/f8968a2188783fac00a4f459ba0b346b-c124e2c2a7cc994bf417702891052037-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Candy Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/yghp19xJ/yara-candy-lattafa-eau-de-parfum-sem-fundo-315b0b49c8cdce356e17601158455038-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Dalal Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 49,99",
    preco: "R$ 499,90",
    imagem: "https://i.postimg.cc/qhcDJnqz/4709fdf4ca2fc1aff3a2812ae7d3e477-a8f237681a39af190a17708192093235-640-0.webp",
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
    marca: "LATTAFA",
    nome: "Wazeer Al Noble Eau de Parfum - Perfume Unissex 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/ThXGGMQ9/wazeer-al-noble-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Elixir 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/HjCHHD3S/yara-elixir-100ml.jpg",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Shagaf Al Ward Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 31,99",
    preco: "R$ 319,90",
    imagem: "https://i.postimg.cc/9RPgmT0D/shagaf-al-ward-al-wataniah-eau-de-parfum-sem-fundo-c5426d77c8ad01737d17601215696839-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "MAISON ALHAMBRA",
    nome: "L'Intrude Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 34,90",
    preco: "R$ 348,95",
    imagem: "https://i.postimg.cc/R61pSfhv/l-intrude-maison-alhambra-eau-de-parfum-sem-fundo-eba44933ee5140996917601435236926-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ASDAAF",
    nome: "Ameerat Al Arab Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 36,90",
    preco: "R$ 368,99",
    imagem: "https://i.postimg.cc/xJGpfH8n/ameerat-al-arab-eau-de-parfum-sem-fundo-032b3cfc158694182517601162179989-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Fakhar Platin Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 43,99",
    preco: "R$ 439,90",
    imagem: "https://i.postimg.cc/N2xdvrbv/fakhar-platin-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ARMAF",
    nome: "Club de Nuit Woman Eau de Parfum - Perfume Feminino 105ml",
    parcelas: "10x de R$ 47,99",
    preco: "R$ 479,90",
    imagem: "https://i.postimg.cc/LYF0Fv9s/club-de-nuit-woman-armaf-eau-de-parfum-sem-fundo-f920205f8e08f9d2a217601429066304-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ASSALA",
    nome: "Assala X Treme Oud Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 39,99",
    preco: "R$ 399,90",
    imagem: "https://i.postimg.cc/PpnFnKX5/3dda12de867acd664823f2aa7a9ef5bf-a15593367d409d75f417726263919635-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "AL WATANIAH",
    nome: "Oud Mystery Intense Eau de Parfum - Perfume Unissex 100ml",
    parcelas: "10x de R$ 34,00",
    preco: "R$ 339,95",
    imagem: "https://i.postimg.cc/ZBzDzjbR/oud-mystery-intense-al-wataniah-eau-de-parfum-sem-fundo-c938a51ca6ec611e9717601222686475-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Al Noble Safeer Eau de Parfum - Perfume Unissex 100ml",
    parcelas: "10x de R$ 39,49",
    preco: "R$ 394,90",
    imagem: "https://i.postimg.cc/r02Y2gVc/al-noble-safeer-lattafa-eau-de-parfum-1-adebd80dc28637cfdf17601123961290-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LATTAFA",
    nome: "Yara Moi Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 39,99",
    preco: "R$ 399,90",
    imagem: "https://i.postimg.cc/WFcfcSNV/bb4c8094f64ae3051a6941a1e24c3bf8-3110e705790be3415917714246454777-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ORIENTICA",
    nome: "Royal Amber Eau de Parfum - Perfume Unissex 80ml",
    parcelas: "10x de R$ 84,89",
    preco: "R$ 848,90",
    imagem: "https://i.postimg.cc/hzR3RMDc/royal-amber-orientica-eau-de-parfum-451b7eaa3e91b1823d17625444307203-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "ASSALA",
    nome: "Assala X Musk 100ml",
    parcelas: "10x de R$ 39,99",
    preco: "R$ 399,90",
    imagem: "https://i.postimg.cc/JH8pFQ3W/assala-x-musk-100ml.webp",
    link: "LINK_DO_PRODUTO"
  }
];


/* ==========================================
   IDENTIFICAR ELEMENTOS DO HTML
========================================== */



/* ==========================================
   CARREGAR PRODUTOS
========================================== */

function carregarProdutosArabes() {

  var listaProdutosArabes =
    document.getElementById("lista-produtos");

  var tituloProdutosArabes =
    document.getElementById("titulo-produtos");

  if (tituloProdutosArabes) {
    tituloProdutosArabes.textContent = "ÁRABES";
  }

  if (!listaProdutosArabes) return;

  listaProdutosArabes.innerHTML = "";

  produtosArabes.forEach(produto => {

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

    listaProdutosArabes.appendChild(card);

  });

}


/* ==========================================
   INICIALIZAR SEÇÃO
========================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", carregarProdutosArabes);
} else {
  carregarProdutosArabes();
}
