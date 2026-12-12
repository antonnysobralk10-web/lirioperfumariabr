
const avaliacoes = [
{
    nome:"@naty15618",
    cidade:"Blumenau-SC",
    foto:"https://i.postimg.cc/Wp5Xj19G/20261115-164521.jpg",
    texto:"Comprei o Yara Candy e simplesmente amei ! 🥰 Meu marido também adorou sentir a fragrância em mim! 💕 Chegou tudo certinho, muito bem embalado e dentro do prazo. Podem comprar sem medo, a loja é de confiança! 💫",
    estrelas:5
  },
  {
    nome:"@gzim_silva",
    cidade:"Blumenau-SC",
    foto:"https://i.postimg.cc/xdyg0464/Gzim.jpg",
    texto:"Comprei um perfume para minha esposa e ela gostou muito! O perfume é original, de procedência real e chegou tudo certo, dentro do prazo. Veio muito bem embalado, protegido com plástico-bolha e com bastante cuidado na caixa. Recomendo a loja!",
    estrelas:5
  },
  {
    nome: "Paulo Siqueira",
    cidade: "Osasco - SP",
    foto: "https://i.postimg.cc/zBL22QHK/Smart-Select-20261015-215511-Instagram.jpg",
    texto: "uma amiga recomendou, disse que tinha o perfume que eu procurava a dias, achei e ainda levei um kit autocuidado pra ela de presente! chegou em 3 dias !!!",
    estrelas: 5
  },
  {
    nome: "@joycee_silvx",
    cidade: "Belém - PA",
    foto: "https://i.postimg.cc/MX2MSCFQ/20261015-203759.jpg",
    texto: "Perfume maravilhoso, cheiro marcante e muito elegante! Valeu muito a pena manaaa ❤️",
    estrelas: 5
  },
  {
    nome: "@viniciussnascimento",
    cidade: "Blumemau - SC",
    foto: "https://i.postimg.cc/vBYhDtjR/Vinicius.jpg",
    texto: "Só perfume topzera galera, tmj Lírio, desconto na próxima ja tá garantido hehe!",
    estrelas: 5
  },
  {
    nome: "@_janaadxx",
    cidade: "Itinga - MA",
    foto: "https://i.postimg.cc/bJygd9Mj/Jana.jpg",
    texto: "Adoreeei a experiência de compra! Tudo muito organizado e atendimento maravilhooso, obrigada lírio!",
    estrelas: 5
  },
  {
    nome: "@oliveira_ae2 ",
    cidade: "Belém- PA",
    foto: "https://i.postimg.cc/j5xcC49n/Oliveira.jpg",
    texto: "Atendimento excelente, tudo feito com muito carinho, acompanhamento pós venda perfeito lírio!! obragada! ",
    estrelas: 5
  },
  {
    nome: "Luana Vieira",
    cidade: "Curitiba - PR",
    foto: "https://i.postimg.cc/vZrs34w9/Screenshot-20261015-221124-Instagram.jpg",
    texto: "chegou tudo em perfeito estado,sem falar do atendimento maravilhoso com a Lírio, perfeita!",
    estrelas: 5
  },
  
  {
    nome: "@andrezin._062",
    cidade: "Goiânia- GO",
    foto: "https://i.postimg.cc/ZRwcNyt6/Adrezin.jpg",
    texto: "gostei demais da conta, chegou mais rápido que o combinado, tá valendo demais!!",
    estrelas: 5
  },
  {
    nome:"Carlita Mendes",
    cidade:"Rio Verde-GO",
    foto:"https://i.postimg.cc/zG7Jqytx/Smart-Select-20261015-221452-Instagram.jpg",
    texto: "Muito Obrigada Lírio, fiquei chocada com a variedade, meus 2 Sabah e meu kit autocuidado chegaram em perfeito estado! ameeei!",
    estrelas: 5
  },
  {
    nome: "@israellbjj",
    cidade: "Belém - PA",
    foto: "https://i.postimg.cc/tJ7zNC9p/Israel.jpg",
    texto: "Gostei bastante do perfume, com certeza vou comprar novamente, vlw lírio, tmj.",
    estrelas: 5
  },
  
  {
    nome: "@sileisacarvalho",
    cidade: "Belém- PA",
    foto: "https://i.postimg.cc/PJcQ3sqH/Sileisa.jpg",
    texto: "Adorei o atendimento da Lírio! Meu perfume chegou muito bem embalado.",
    estrelas: 5
  },
  {
    nome: "@bela.nitta",
    cidade: "Belém- PA",
    foto: "https://i.postimg.cc/FzqVW5KQ/Belanita.jpg",
    texto: "Primeira compra na loja e tive uma ótima experiência. Recomendo demais a Lírio!",
    estrelas: 5
  },
  
  {
    nome: "@glenny_6",
    cidade: "Belém- PA",
    foto: "https://i.postimg.cc/Rhcs4B0Z/IMG-20261015-WA0428.jpg",
    texto: "Amei meu perfume! O cheiro é maravilhosooo, já quero comprar outro, ameei lírioo😍",
    estrelas: 5
  },
  
];

const track = document.querySelector(".depo-track");
const indicadores = document.querySelector(".depo-indicadores");
let atual = 0;

function mostrarAvaliacoes() {
  if (!track || !indicadores) return;

  track.innerHTML = avaliacoes.map((a, i) => {
    const inicial = (a.nome || "?").replace(/^[^A-Za-zÀ-ú]+/, "").trim().charAt(0).toUpperCase();
    return `
    <article class="depo-card">
      <div class="depo-cliente">
        <span class="depo-avatar" style="position:relative;display:inline-flex;width:82px;height:82px;">
          <img class="depo-foto" src="${a.foto}" alt="${a.nome}"
            loading="lazy" onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex';">
          <span class="depo-inicial" style="display:none;width:82px;height:82px;border:2px solid #D6B879;border-radius:50%;background:#172747;color:#D6B879;align-items:center;justify-content:center;font-size:34px;font-weight:700;">${inicial}</span>
        </span>
        <div class="depo-identificacao">
          <h3>${a.nome}</h3>
          <div class="depo-estrelas" aria-label="${a.estrelas} de 5 estrelas">
            ${"★".repeat(Math.max(0, Math.min(5, a.estrelas)))}
          </div>
          <span class="depo-local">${a.cidade}</span>
        </div>
      </div>
      <p class="depo-texto">“${a.texto}”</p>
      <span class="depo-selo">Experiência de cliente</span>
    </article>
  `;
  }).join("");

  
const totalPontos = Math.min(5, avaliacoes.length);

indicadores.innerHTML = Array.from(
  { length: totalPontos },
  (_, i) => `
    <button
      class="depo-ponto ${i === 0 ? "ativo" : ""}"
      type="button"
      aria-label="Grupo de avaliações ${i + 1}"
      aria-current="${i === 0 ? "true" : "false"}"
      data-ponto="${i}">
    </button>
  `
).join("");


  atualizarCarrossel();

  // O Postimages às vezes trava sem responder: a foto fica "pendente"
  // para sempre e o onerror nunca dispara. Após 8s, qualquer foto
  // que não carregou vira a inicial do nome.
  setTimeout(() => {
    track.querySelectorAll(".depo-foto").forEach((img) => {
      if (!img.complete || img.naturalWidth === 0) {
        img.dispatchEvent(new Event("error"));
      }
    });
  }, 8000);
}


function atualizarCarrossel() {
  if (!track || !avaliacoes.length) return;

  atual = (atual + avaliacoes.length) % avaliacoes.length;

  track.style.transform = `translateX(-${atual * 100}%)`;

  const pontos = indicadores.querySelectorAll(".depo-ponto");
  const totalPontos = pontos.length;

  pontos.forEach((p, i) => {
    let ativo;

    if (avaliacoes.length <= 5) {
      ativo = i === atual;
    } else {
      const inicio = Math.min(
        Math.max(atual - 2, 0),
        avaliacoes.length - 5
      );

      ativo = i === atual - inicio;
    }

    p.classList.toggle("ativo", ativo);
    p.setAttribute("aria-current", ativo ? "true" : "false");
  });
}


document.querySelector(".depo-anterior")?.addEventListener("click", () => {
  atual--;
  atualizarCarrossel();
});

document.querySelector(".depo-proximo")?.addEventListener("click", () => {
  atual++;
  atualizarCarrossel();
});


indicadores?.addEventListener("click", e => {
  const ponto = e.target.closest(".depo-ponto");
  if (!ponto) return;

  const i = [...indicadores.children].indexOf(ponto);

  if (avaliacoes.length <= 5) {
    atual = i;
  } else {
    const inicio = Math.min(
      Math.max(atual - 2, 0),
      avaliacoes.length - 5
    );

    atual = inicio + i;
  }

  atualizarCarrossel();
});


mostrarAvaliacoes();
