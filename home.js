
/* =================================
   CADASTRO DE E-MAIL
================================= */

const formulario = document.querySelector(".novidades-conteudo form");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const email = formulario.querySelector("input").value;

    if (email.trim() !== "") {

        alert("E-mail cadastrado com sucesso! Obrigada por acompanhar a Docely.");

        formulario.reset();

    }

});


/* =================================
   NAVEGAÇÃO DO MENU
================================= */

const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        linksMenu.forEach(function(item) {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");

    });

});


/* =================================
   ANIMAÇÃO DOS PRODUTOS
================================= */

const produtos = document.querySelectorAll(".produto");

produtos.forEach(function(produto) {

    produto.addEventListener("mouseenter", function() {
        produto.style.transform = "translateY(-5px)";
    });

    produto.addEventListener("mouseleave", function() {
        produto.style.transform = "translateY(0)";
    });

});
