
function confirmarPagamento() {
    const pagamento = document.querySelector('input[name="pagamento"]:checked');
    const aviso = document.getElementById("aviso");

    if (!pagamento) {
        aviso.textContent = "Por favor, escolha uma forma de pagamento.";
        aviso.style.color = "#ed3862";
        return;
    }

    localStorage.setItem("formaPagamento", pagamento.value);

    window.location.href = "confirmacao.html";
}
