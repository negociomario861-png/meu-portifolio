// Formulário de contato: valida campos e apresenta feedback na própria página.
const formulario = document.querySelector("#form-contato");
const mensagemRetorno = document.querySelector("#mensagem-retorno");
const ano = document.querySelector("#ano");

ano.textContent = new Date().getFullYear();

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // Evita recarregar a página ao enviar.

  const nome = formulario.querySelector("#nome").value.trim();
  const email = formulario.querySelector("#email").value.trim();
  const mensagem = formulario.querySelector("#mensagem").value.trim();

  if (nome === "" || email === "" || mensagem === "") {
    mensagemRetorno.textContent = "Por favor, preencha seu nome, e-mail e mensagem.";
    mensagemRetorno.style.color = "#dc2626";
    return;
  }

  // Verificação simples do formato do e-mail.
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formatoEmail.test(email)) {
    mensagemRetorno.textContent = "Digite um endereço de e-mail válido.";
    mensagemRetorno.style.color = "#dc2626";
    return;
  }

  mensagemRetorno.textContent = `Obrigado pelo contato, ${nome}! Sua mensagem foi registrada nesta demonstração.`;
  mensagemRetorno.style.color = "#16a34a";
  formulario.reset();
});
