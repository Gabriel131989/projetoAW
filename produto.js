
const produtos = [
    {
        nome: "Brigadeiro Gourmet",
        preco: 3.00,
        imagem: "brigadeiro.jpeg",
        descricao: "Feito com chocolate nobre e ingredientes selecionados. Cremoso, delicioso e irresistível!"
    },
    {
        nome: "Brigadeiro de Ninho",
        preco: 4.00,
        imagem: "brigadeironinho.jpeg",
        descricao: "Preparado com leite em pó e ingredientes selecionados. Cremoso e cheio de sabor!"
    },
    {
        nome: "Brownie",
        preco: 7.00,
        imagem: "brownie.jpg",
        descricao: "Brownie macio, com muito chocolate e uma textura irresistível!"
    },
    {
        nome: "Cupcake",
        preco: 8.00,
        imagem: "cupcake.jpg.avif",
        descricao: "Massa fofinha com cobertura cremosa, preparado com muito carinho!"
    },
    {
        nome: "Bolo",
        preco: 10.00,
        imagem: "bolo.jpeg",
        descricao: "Um bolo delicioso, preparado com ingredientes selecionados para adoçar seu dia!"
    }
];

let produtoAtual = 0;
let quantidade = 1;

function trocarProduto(indice) {
    produtoAtual = indice;
    quantidade = 1;

    const produto = produtos[indice];

    document.getElementById("imagemPrincipal").src = produto.imagem;
    document.getElementById("imagemPrincipal").alt = produto.nome;
    document.getElementById("nomeProduto").textContent = produto.nome;

    document.getElementById("precoProduto").textContent =
        produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("descricaoProduto").textContent = produto.descricao;
    document.getElementById("nomeCaminho").textContent = produto.nome;
    document.getElementById("valorQuantidade").textContent = quantidade;

    const miniaturas = document.querySelectorAll(".miniatura");

    miniaturas.forEach((miniatura, i) => {
        miniatura.classList.toggle("ativa", i === indice);
    });
}

function proximaFoto() {
    let proximo = (produtoAtual + 1) % produtos.length;
    trocarProduto(proximo);
}

function fotoAnterior() {
    let anterior = (produtoAtual - 1 + produtos.length) % produtos.length;
    trocarProduto(anterior);
}

function aumentarQuantidade() {
    quantidade++;
    document.getElementById("valorQuantidade").textContent = quantidade;
}

function diminuirQuantidade() {
    if (quantidade > 1) {
        quantidade--;
        document.getElementById("valorQuantidade").textContent = quantidade;
    }
}

function adicionarCarrinho() {
    alert(
        quantidade + " unidade(s) de " +
        produtos[produtoAtual].nome +
        " adicionada(s) ao carrinho!"
    );
}

function comprarAgora() {
    alert("Produto selecionado! A integração com o carrinho será feita posteriormente.");
}
