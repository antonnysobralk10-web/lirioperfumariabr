/* ==========================================
   LÍRIO PERFUMARIA — SEÇÃO IMPORTADOS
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

const produtosImportados = [
  {
    marca: "FERRARI",
    nome: "Ferrari Black Eau de Toilette - Perfume Masculino 125ml",
    parcelas: "10x de R$ 32,59",
    preco: "R$ 325,90",
    imagem: "https://i.postimg.cc/k6pr3Kps/ferrari-black-eau-de-toilette-sem-fundo-ac09d81b1cb92b97a617602033847332-640-0.webp",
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
    marca: "RABANNE",
    nome: "1 Million Eau de Toilette - Perfume Masculino 100ml",
    parcelas: "10x de R$ 71,69",
    preco: "R$ 716,90",
    imagem: "https://i.postimg.cc/hQn2Y0L3/1-million-100ml.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "CAROLINA HERRERA",
    nome: "212 VIP Rosé Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 56,69",
    preco: "R$ 566,90",
    imagem: "https://i.postimg.cc/qh5fVy55/212-vip-rose-carolina-herrera-eau-de-parfum-3-3aae85240e3d53def717758557368518-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "BRITNEY SPEARS",
    nome: "Fantasy Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 39,49",
    preco: "R$ 394,90",
    imagem: "https://i.postimg.cc/KkHXSBHV/2ec11dce5a015a53402a9a057c0a3177-a3a3705c69ed4f371017374035126930-640-0.webp",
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
    marca: "SAINT LAURENT",
    nome: "Libre Eau de Parfum - Perfume Feminino 90ml",
    parcelas: "10x de R$ 102,09",
    preco: "R$ 1.020,90",
    imagem: "https://i.postimg.cc/7JGFxhFX/libre-saint-laurent-eau-de-parfum-98eb2c17a5389a6c7917612573815421-640-0.webp",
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
    marca: "JEAN PAUL GAULTIER",
    nome: "Scandal Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 61,69",
    preco: "R$ 616,90",
    imagem: "https://i.postimg.cc/YLG5p05X/scandal-jean-paul-gaultier-eau-de-parfum-d9435998c6d2bc28f417602386025234-640-0.webp",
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
    nome: "MYSLF Eau de Parfum - Perfume Masculino 100ml",
    parcelas: "10x de R$ 113,39",
    preco: "R$ 1.133,90",
    imagem: "https://i.postimg.cc/MfMCWHC4/myslf-eau-de-parfum-0a078269c39924e2dc17612582845830-640-0.webp",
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
    marca: "LA RIVE",
    nome: "Miss Dream Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/kR60nG00/miss-dream-3247a33d9b6c9a003117612591882597-640-0.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "PRADA",
    nome: "Paradoxe Eau de Parfum - Perfume Feminino 30ml",
    parcelas: "10x de R$ 76,69",
    preco: "R$ 766,90",
    imagem: "https://i.postimg.cc/0KMT8rg1/e93425a8f9e28db3948ac9f83e747823-ed57a868c3a9cdcf6017679073502181-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "LA RIVE",
    nome: "Her Choice for Women Eau de Parfum - Perfume Feminino 100ml",
    parcelas: "10x de R$ 11,69",
    preco: "R$ 116,90",
    imagem: "https://i.postimg.cc/p5hw2yNv/her-choice-c3cac72c29dd93667b17612596839469-1024-1024.webp",
    link: "LINK_DO_PRODUTO"
  },
  {
    marca: "DOLCE & GABBANA",
    nome: "Light Blue Eau de Toilette - Perfume Feminino 50ml",
    parcelas: "10x de R$ 81,69",
    preco: "R$ 816,90",
    imagem: "https://i.postimg.cc/JHQpCBKD/light-blue-50ml.webp",
    link: "LINK_DO_PRODUTO"
  }
];


/* ==========================================
   IDENTIFICAR ELEMENTOS DO HTML
========================================== */



/* ==========================================
   CARREGAR PRODUTOS
========================================== */

function carregarProdutosImportados() {

  var listaProdutosImportados =
    document.getElementById("lista-produtos-importados");

  var tituloProdutosImportados =
    document.getElementById("titulo-produtos-importados");

  if (tituloProdutosImportados) {
    tituloProdutosImportados.textContent = "IMPORTADOS";
  }

  if (!listaProdutosImportados) return;

  listaProdutosImportados.innerHTML = "";

  produtosImportados.forEach(produto => {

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

    listaProdutosImportados.appendChild(card);

  });

}


/* ==========================================
   INICIALIZAR SEÇÃO
========================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", carregarProdutosImportados);
} else {
  carregarProdutosImportados();
}
