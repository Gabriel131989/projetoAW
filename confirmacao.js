
const numero = Math.floor(10000 + Math.random() * 90000);

document.getElementById("numeroPedido").textContent = "#" + numero;

const pagamentoEscolhido = localStorage.getItem("formaPagamento");

if (pagamentoEscolhido) {
    document.getElementById("formaPagamento").textContent = pagamentoEscolhido;
}
