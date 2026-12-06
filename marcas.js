
/* =========================================
   LÍRIO PERFUMARIA — CARROSSEL DE MARCAS

   CADASTRE AS LOGOS NESTA LISTA.
   NÃO PRECISA ALTERAR O HTML.
========================================= */

const marcasLirio = [

    {
        nome: "LATTAFA",
        imagem: "https://i.postimg.cc/SNsj5PhK/Smart-Select-20261114-142313-Google.jpg"
    },

    {
        nome: "DIOR",
        imagem: "https://i.postimg.cc/rmZ2tQPp/diorlogo.jpg"
    },
    {
       nome:"SOSPIRO",
       imagem:"https://i.postimg.cc/8kdgW2yC/Smart-Select-20261114-180143-Google.jpg"
    
    },
    {
      nome:"ORIENTICA",
      imagem:"https://i.postimg.cc/htdrQBrQ/Smart-Select-20261114-180657-Google.jpg"
    },

    {
        nome: "ARMAF",
        imagem: "https://i.postimg.cc/Jzjyck8Q/Smart-Select-20261114-143827-Google.jpg"
    },

    {
        nome: "AL WATANIAH",
        imagem: "https://i.postimg.cc/KjN5qHtn/Smart-Select-20261114-144652-Google.jpg"
    },

    {
        nome: "FRENCH AVENUE",
        imagem: "https://i.postimg.cc/NfzV7KDM/Smart-Select-20261114-144829-Google.jpg"
    },
  
    {
       nome:"PRADA",
       imagem:"https://i.postimg.cc/P5tqnFYh/Smart-Select-20261114-150336-Google.jpg"
    
    },
    {
      nome:"RABANNE",
      imagem:"https://i.postimg.cc/tRvY0Vj5/Smart-Select-20261114-175131-Google.jpg"
    },
    {
      nome:"AURA",
      imagem:"https://i.postimg.cc/0j4Q7hf3/Smart-Select-20261114-174824-Google.jpg"
    
    },
    {
      nome:"ASDAAF",
      imagem:"https://i.postimg.cc/brrrDqQG/Smart-Select-20261114-174656-Google.jpg"
    }

];


/* =========================================
   CONFIGURAÇÕES
========================================= */

(function iniciarCarrosselMarcas() {

    const secao = document.getElementById("lirio-marcas");

    if (!secao) return;

    const cartao = secao.querySelector("#marca-cartao");
    const indicador = secao.querySelector("#marcas-indicador");

    const anterior = secao.querySelector(".marca-anterior");
    const proxima = secao.querySelector(".marca-proxima");

    if (!cartao || !indicador || !anterior || !proxima) return;


    /* IGNORAR LOGOS AINDA NÃO CADASTRADAS */

    const logos = marcasLirio.filter(function(marca) {

        return marca.imagem &&
               marca.imagem.startsWith("http");

    });

    if (logos.length === 0) return;


    let indiceAtual = 0;
    let intervalo = null;
    let temporizadorRetorno = null;
    let inicioToque = 0;

    const TEMPO_TROCA = 2000;
    const TEMPO_RETORNO = 2000;


    /* =====================================
       MOSTRAR LOGOTIPO
    ===================================== */

    function mostrarMarca() {

        const marca = logos[indiceAtual];

        cartao.style.opacity = "0";

        setTimeout(function() {

            const imagem = document.createElement("img");

            imagem.src = marca.imagem;
            imagem.alt = "Logotipo " + marca.nome;

            imagem.onerror = function() {

                cartao.replaceChildren();

                console.error(
                    "Não foi possível carregar a logo: " + marca.nome
                );

            };

            cartao.replaceChildren(imagem);

            cartao.style.opacity = "1";

        }, 180);


        /* INDICADORES */

        indicador.replaceChildren();

        logos.forEach(function(item, i) {

            const ponto = document.createElement("button");

            ponto.type = "button";
            ponto.className = "marca-ponto";

            ponto.setAttribute(
                "aria-label",
                "Mostrar logo " + item.nome
            );

            if (i === indiceAtual) {
                ponto.classList.add("ativo");
            }

            ponto.addEventListener("click", function() {

                indiceAtual = i;

                mostrarMarca();

                pausarEReiniciar();

            });

            indicador.appendChild(ponto);

        });

    }


    /* =====================================
       AVANÇAR
    ===================================== */

    function proximaMarca() {

        indiceAtual = (indiceAtual + 1) % logos.length;

        mostrarMarca();

    }


    /* =====================================
       VOLTAR
    ===================================== */

    function marcaAnterior() {

        indiceAtual =
            (indiceAtual - 1 + logos.length) % logos.length;

        mostrarMarca();

    }


    /* =====================================
       MOVIMENTAÇÃO AUTOMÁTICA
    ===================================== */

    function iniciarAutomatico() {

        clearInterval(intervalo);
        clearTimeout(temporizadorRetorno);

        if (logos.length > 1) {

            intervalo = setInterval(
                proximaMarca,
                TEMPO_TROCA
            );

        }

    }


    /* =====================================
       PAUSAR APÓS INTERAÇÃO
    ===================================== */

    function pausarEReiniciar() {

        clearInterval(intervalo);
        clearTimeout(temporizadorRetorno);

        temporizadorRetorno = setTimeout(function() {

            iniciarAutomatico();

        }, TEMPO_RETORNO);

    }


    /* =====================================
       SETAS LATERAIS
    ===================================== */

    proxima.addEventListener("click", function() {

        proximaMarca();

        pausarEReiniciar();

    });

    anterior.addEventListener("click", function() {

        marcaAnterior();

        pausarEReiniciar();

    });


    /* =====================================
       DESLIZAR NO CELULAR
    ===================================== */

    cartao.addEventListener("touchstart", function(event) {

        inicioToque = event.changedTouches[0].clientX;

        clearInterval(intervalo);

    }, { passive: true });


    cartao.addEventListener("touchend", function(event) {

        const fimToque = event.changedTouches[0].clientX;

        const diferenca = fimToque - inicioToque;

        if (Math.abs(diferenca) > 40) {

            if (diferenca < 0) {

                proximaMarca();

            } else {

                marcaAnterior();

            }

        }

        pausarEReiniciar();

    }, { passive: true });


    /* =====================================
       PAUSAR AO PASSAR O MOUSE
    ===================================== */

    const carrossel = secao.querySelector(".marcas-carrossel");

    carrossel.addEventListener("mouseenter", function() {

        clearInterval(intervalo);

    });

    carrossel.addEventListener("mouseleave", function() {

        iniciarAutomatico();

    });


    /* =====================================
       INICIALIZAR CARROSSEL
    ===================================== */

    mostrarMarca();

    iniciarAutomatico();

})();
