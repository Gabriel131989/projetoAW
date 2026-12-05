
// QUANTIDADE DOS PRODUTOS

var botoesQuantidade = document.querySelectorAll(".quantidade button");

botoesQuantidade.forEach(function(botao) {

    botao.addEventListener("click", function() {

        var quantidade = botao.parentElement.querySelector("span");

        var valor = Number(quantidade.textContent);

        if (botao.textContent == "+") {
            valor = valor + 1;
        }

        else if (botao.textContent == "-" && valor > 1) {
            valor = valor - 1;
        }

        quantidade.textContent = valor;

        atualizarTotal();

    });

});


// ATUALIZAR OS VALORES

function atualizarTotal() {

    var produtos = document.querySelectorAll(".produto-carrinho");

    var total = 0;

    produtos.forEach(function(produto) {

        var precoTexto = produto.querySelector(".preco").textContent;

        var preco = Number(precoTexto.replace("R$", "").replace(",", "."));

        var quantidade = Number(produto.querySelector(".quantidade span").textContent);

        var subtotal = preco * quantidade;

        produto.querySelector(".subtotal").textContent =
            "R$ " + subtotal.toFixed(2).replace(".", ",");

        total = total + subtotal;

    });

    document.querySelector(".linha-resumo strong").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

    document.querySelector(".linha-total strong:last-child").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

}


// EXCLUIR PRODUTOS

var botoesExcluir = document.querySelectorAll(".excluir");

botoesExcluir.forEach(function(botao) {

    botao.addEventListener("click", function() {

        var produto = botao.parentElement;

        produto.remove();

        atualizarTotal();

    });

});


// FORMA DE ENTREGA

var opcoesEntrega = document.querySelectorAll('input[name="entrega"]');

opcoesEntrega.forEach(function(opcao) {

    opcao.addEventListener("change", function() {

        var entrega = document.querySelectorAll(".linha-resumo span");

        if (opcao.checked && opcao.nextElementSibling.textContent.includes("Retirada na loja")) {
            entrega[2].textContent = "Grátis";
        }

        else if (opcao.checked) {
            entrega[2].textContent = "Calcular";
        }

    });

});


// BOTÃO DE FINALIZAR COMPRA

var botaoFinalizar = document.querySelector(".resumo-pedido .finalizar");

botaoFinalizar.addEventListener("click", function() {

    var produtos = document.querySelectorAll(".produto-carrinho");

    if (produtos.length == 0) {
        alert("Seu carrinho está vazio!");
    }

    else {
        alert("Obrigado pela preferência! Sua compra está quase finalizada.");
    }

});


// BOTÃO DO CUPOM

var botaoCupom = document.querySelector(".campo-cupom button");

botaoCupom.addEventListener("click", function() {

    var cupom = document.querySelector(".campo-cupom input").value;

    if (cupom == "") {
        alert("Digite seu código promocional!");
    }

    else {
        alert("Cupom informado! A validação será feita no atendimento.");
    }

});
