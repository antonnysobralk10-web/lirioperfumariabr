/* ==========================================
   LÍRIO PERFUMARIA — COMO COMPRAR
   Clique no botão "Como Comprar" abre o texto
   com os passos; clique de novo fecha.
   Não precisa mexer em nada aqui.
========================================== */

(function () {
    var secao = document.getElementById("secao-como-comprar");
    var botao = document.getElementById("botao-como-comprar");
    var texto = document.getElementById("texto-como-comprar");

    if (!secao || !botao || !texto) {
        return;
    }

    botao.addEventListener("click", function () {
        var aberto = secao.classList.toggle("aberto");
        texto.hidden = !aberto;
        botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
})();
