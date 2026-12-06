/* ==========================================
   LÍRIO PERFUMARIA — BOTÃO COMPRAR (WHATSAPP)
   Arquivo único para TODAS as seções.

   VOCÊ NÃO PRECISA ESCREVER O BOTÃO EM CADA CARD.
   Basta este arquivo. Ele mesmo replica o botão
   em todos os cards, de todas as seções — as 4 de
   agora e qualquer seção nova no mesmo modelo.

   O HTML do botão (o modelo que ele replica) é este:
     <a href="#" class="produto-botao-comprar">Comprar</a>
   Você não precisa colar ele em cada card: o arquivo
   cria um igual para cada perfume, já com o link do
   WhatsApp e a mensagem daquele perfume.

   Como usar (só 2 passos):
   1. Suba este arquivo junto com o site, na mesma
      pasta do Index.html.
   2. Chame ele UMA vez no HTML, com defer, em
      qualquer lugar — por exemplo, logo antes de
      </body>:
      <script src="comprar-whatsapp.js" defer></script>
      Não precisa trocar os .js das seções, nem a
      ordem deles: este arquivo funciona mesmo com
      o .js antigo da seção, porque ele procura os
      cards depois que eles aparecem na página e
      coloca o botão neles. Se o .js da seção já
      chama criarBotaoComprar, ele não duplica.

   Ao clicar em "Comprar", ele abre o WhatsApp com
   a mensagem pronta, com os dados daquele perfume.
   Exemplo:
   "Olá Lírio, quero finalizar a compra do perfume
   LATTAFA Yara 100ml (R$ 199,90 - 5x de R$ 39,98)."

   3. Troque o número abaixo pelo WhatsApp da loja.
========================================== */

/* TROQUE PELO NÚMERO DA LOJA
   Formato: código do país + DDD + número, só dígitos
   Exemplo: 5591985033038
   (se o arquivo for chamado várias vezes na mesma
   página, ele não dá erro de número duplicado) */
var WHATSAPP_NUMERO = (typeof WHATSAPP_NUMERO === "undefined")
    ? "5591985033038"
    : WHATSAPP_NUMERO;

/* Cria o botão Comprar de UM perfume.
   Recebe o produto (marca, nome, preco, parcelas)
   e devolve o botão pronto para colocar no card.
   O .js de uma seção nova pode chamar esta função
   na hora de montar o card — mas não precisa, o
   arquivo também coloca o botão sozinho (abaixo). */
function criarBotaoComprar(produto) {
    const mensagem =
        "Olá Lírio, quero finalizar a compra do perfume " +
        produto.marca + " " + produto.nome +
        " (" + produto.preco + " - " + produto.parcelas + ").";

    const botaoComprar = document.createElement("a");
    botaoComprar.href =
        "https://wa.me/" + WHATSAPP_NUMERO +
        "?text=" + encodeURIComponent(mensagem);
    botaoComprar.target = "_blank";
    botaoComprar.rel = "noopener";
    botaoComprar.className = "produto-botao-comprar";
    botaoComprar.textContent = "Comprar";
    return botaoComprar;
}

function textoDo(card, classe) {
    const el = card.querySelector("." + classe);
    return el ? el.textContent.trim() : "";
}

function lerProdutoDoCard(card) {
    return {
        marca: textoDo(card, "produto-marca"),
        nome: textoDo(card, "produto-nome"),
        parcelas: textoDo(card, "produto-parcelas"),
        preco: textoDo(card, "produto-preco")
    };
}

/* Coloca o botão em UM card (se ele ainda não tem) */
function adicionarBotaoComprar(card) {
    if (card.querySelector(".produto-botao-comprar")) {
        return;
    }
    const botaoVerMais = card.querySelector(".produto-botao");
    if (!botaoVerMais) {
        return;
    }
    // Se o botão principal já se chama "Comprar" (o Ver mais
    // virou Comprar), ele já é o botão de pedido — não
    // coloca um segundo botão Comprar embaixo dele.
    if (botaoVerMais.textContent.trim().toLowerCase() === "comprar") {
        return;
    }
    const botaoComprar = criarBotaoComprar(lerProdutoDoCard(card));
    botaoVerMais.after(botaoComprar);
}

/* Replica o botão em TODOS os cards da página */
function aplicarBotaoComprarEmTodos() {
    document.querySelectorAll(".produto-card").forEach(adicionarBotaoComprar);
}

function iniciarBotaoComprar() {
    aplicarBotaoComprarEmTodos();
    // Se um card novo aparecer depois (seção ou produto
    // novo), coloca o botão nele automaticamente
    if (typeof MutationObserver !== "undefined" && document.body) {
        const observador = new MutationObserver(function () {
            aplicarBotaoComprarEmTodos();
        });
        observador.observe(document.body, { childList: true, subtree: true });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarBotaoComprar);
} else {
    iniciarBotaoComprar();
}
