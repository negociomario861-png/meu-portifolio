const formulario = document.querySelector("#form-contato");
const mensagemRetorno = document.querySelector("#mensagem-retorno");
const ano = document.querySelector("#ano");
const menuToggle = document.querySelector(".menu-toggle");
const navegacao = document.querySelector("#nav-principal");

if (ano) ano.textContent = new Date().getFullYear();

if (menuToggle && navegacao) {
  menuToggle.addEventListener("click", () => {
    const aberto = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!aberto));
    menuToggle.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
    navegacao.classList.toggle("is-open", !aberto);
  });

  navegacao.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navegacao.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

if (formulario && mensagemRetorno) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nome = formulario.querySelector("#nome").value.trim();
    const email = formulario.querySelector("#email").value.trim();
    const mensagem = formulario.querySelector("#mensagem").value.trim();
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    mensagemRetorno.className = "";
    if (!nome || !email || !mensagem) {
      mensagemRetorno.textContent = "Preencha seu nome, e-mail e mensagem.";
      mensagemRetorno.classList.add("form-error");
      return;
    }
    if (!formatoEmail.test(email)) {
      mensagemRetorno.textContent = "Digite um endereço de e-mail válido.";
      mensagemRetorno.classList.add("form-error");
      return;
    }

    mensagemRetorno.textContent = `Obrigado, ${nome}! Os dados foram validados. Para receber mensagens, ainda é necessário conectar um serviço de formulário.`;
    mensagemRetorno.classList.add("form-success");
    formulario.reset();
  });
}
