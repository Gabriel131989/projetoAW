
const formulario = document.querySelector(".formulario-contato");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const assunto = document.querySelector("#assunto").value;
    const mensagem = document.querySelector("#mensagem").value;

    if (nome === "" || email === "" || assunto === "" || mensagem === "") {

        alert("Preencha todos os campos!");

    } else {

        alert("Mensagem preenchida com sucesso! Obrigado por entrar em contato com a Docely ♡");

        formulario.reset();

    }

});
