
const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");

const lista = document.querySelector(".produtos-carrinho");

const modelo = document.querySelector("#modelo-produto");

carrinho.forEach(function(item) {

    const produto = modelo.content.firstElementChild.cloneNode(true);

    produto.dataset.preco = item.preco;

    produto.querySelector(".produto-info span").textContent = item.nome;

    const imagem = produto.querySelector("img");

    imagem.src = item.imagem;
    imagem.alt = item.nome;

    produto.querySelector(".preco").textContent =
        "R$ " + Number(item.preco).toFixed(2).replace(".", ",");

    produto.querySelector(".quantidade span").textContent =
        item.quantidade;

    lista.appendChild(produto);

});

const produtos = document.querySelectorAll(".produto-carrinho");

let desconto = 0;

function atualizarCarrinho() {

    let total = 0;

    const itens = [];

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

            itens.push({

                nome: produto.querySelector(".produto-info span").textContent,

                imagem: produto.querySelector("img").getAttribute("src"),

                preco: preco,

                quantidade: quantidade

            });

        }

    });

    localStorage.setItem("carrinho", JSON.stringify(itens));

    document.querySelector("#carrinho-vazio").hidden =
        itens.length !== 0;

    document.querySelector(".finalizar").disabled =
        itens.length === 0;

    const valorDesconto = total * desconto;

    const totalFinal = total - valorDesconto;

    const linhas = document.querySelectorAll(".linha-resumo");

    linhas[0].querySelector("strong").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

    linhas[1].querySelector("span:last-child").textContent =
        "R$ " + valorDesconto.toFixed(2).replace(".", ",");

    document.querySelector(".linha-total strong:last-child").textContent =
        "R$ " + totalFinal.toFixed(2).replace(".", ",");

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

document.querySelector("#form-cupom").addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.querySelector("#codigo-cupom").value;

    const mensagem = document.querySelector("#mensagem-cupom");

    if (codigo.toUpperCase() === "DOCELY10") {

        desconto = 0.10;

        mensagem.textContent = "Cupom aplicado com sucesso!";

        mensagem.classList.add("sucesso");
        mensagem.classList.remove("erro");

    } else {

        desconto = 0;

        mensagem.textContent = "Cupom inválido.";

        mensagem.classList.add("erro");
        mensagem.classList.remove("sucesso");

    }

    atualizarCarrinho();

});

const opcoesEntrega = document.querySelectorAll('input[name="entrega"]');

opcoesEntrega.forEach(function(opcao) {

    opcao.addEventListener("change", function() {

        const entrega = document.querySelectorAll(".linha-resumo")[2];

        if (opcao.value === "retirada" && opcao.checked) {

            entrega.querySelector("span:last-child").textContent = "Grátis";

        } else if (opcao.checked) {

            entrega.querySelector("span:last-child").textContent = "A combinar";

        }

    });

});

document.querySelector(".finalizar").addEventListener("click", function() {

    window.location.href = "pagamento.html";

});

atualizarCarrinho();