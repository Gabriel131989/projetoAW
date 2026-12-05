const produtos = document.querySelectorAll(".produto-carrinho");

function atualizarCarrinho() {

    let total = 0;

    produtos.forEach(function(produto) {

        if (document.body.contains(produto)) {

            const preco = Number(produto.dataset.preco);

            const quantidade = Number(
                produto.querySelector(".quantidade span").textContent
            );

            const subtotal = preco * quantidade;

            produto.querySelector(".subtotal").textContent =
                "R$ " + subtotal.toFixed(2).replace(".", ",");

            total = total + subtotal;

        }

    });

    document.querySelector(".linha-resumo strong").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

    document.querySelector(".linha-total strong:last-child").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

}

produtos.forEach(function(produto) {

    const botoes = produto.querySelectorAll(".quantidade button");

    const numero = produto.querySelector(".quantidade span");

    botoes[0].addEventListener("click", function() {

        let quantidade = Number(numero.textContent);

        if (quantidade > 1) {

            quantidade = quantidade - 1;

            numero.textContent = quantidade;

            atualizarCarrinho();

        }

    });

    botoes[1].addEventListener("click", function() {

        let quantidade = Number(numero.textContent);

        quantidade = quantidade + 1;

        numero.textContent = quantidade;

        atualizarCarrinho();

    });

    produto.querySelector(".excluir").addEventListener("click", function() {

        produto.remove();

        atualizarCarrinho();

    });

});

atualizarCarrinho();