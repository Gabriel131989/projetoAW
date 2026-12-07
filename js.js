function mostrarDetalhes(botao) {
        let informacoes = botao.nextElementSibling;
        if (informacoes.hidden) {
            informacoes.hidden = false;
            botao.innerText = "Ver menos";
        } else {
            informacoes.hidden = true;
            botao.innerText = "Ver detalhes";
        }
    }
    function verMais() {
        let produtos = document.querySelectorAll(".produto-extra");
        let botao = document.getElementById("botao-ver-mais");
        produtos.forEach(function(produto) {
            produto.hidden = !produto.hidden;
        });
        if (produtos.length > 0 && produtos[0].hidden) {
            botao.innerText = "Ver mais";
        } else {
            botao.innerText = "Ver menos";
        }
    }
document.addEventListener("DOMContentLoaded", function() {
    const botoes = document.querySelectorAll(".adicionar-carrinho");
    botoes.forEach(function(botao) {
        botao.addEventListener("click", function() {
            const nome = botao.dataset.nome;
            const preco = Number(botao.dataset.preco);

            if (!nome || !Number.isFinite(preco)) {
                alert("Erro ao identificar o produto!");
                return;
            }

            let carrinho = JSON.parse(
                localStorage.getItem("carrinho") || "[]"
            );
            const produto = carrinho.find(function(item) {
                return item.nome === nome;
            });
            if (produto) {
                produto.quantidade++;
            } else {
                carrinho.push({
                    nome: nome,
                    preco: preco,
                    quantidade: 1
                });
            }
            localStorage.setItem(
                "carrinho",
                JSON.stringify(carrinho)
            );
            alert(nome + " foi adicionado ao carrinho!");
        });
    });
});
const filtros = document.querySelectorAll(".filtro");
const produtos = document.querySelectorAll(".lista-produtos .card");
filtros.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const categoria = botao.dataset.filtro;
        produtos.forEach(function(produto) {
            if (
                categoria === "todos" ||
                produto.dataset.categoria === categoria
            ) {
                produto.style.display = "";
            } else {
                produto.style.display = "none";
            }
        });
    });
});