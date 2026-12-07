
const imagens = [
    "docelysobre.jpg",
    "docelysobre2.jpg",
    "docelysobre3.jpg",
    "docelysobre4.jpg"
];

let imagemAtual = 0;

function mostrarImagem() {
    const imagem = document.getElementById("imagemSobre");

    imagem.style.opacity = 0;

    setTimeout(() => {
        imagem.src = imagens[imagemAtual];
        imagem.style.opacity = 1;
    }, 200);
}

function proximaImagem() {
    imagemAtual = (imagemAtual + 1) % imagens.length;
    mostrarImagem();
}

function imagemAnterior() {
    imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
    mostrarImagem();
}

setInterval(proximaImagem, 3000);
