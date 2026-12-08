
const botaoEntrar = document.getElementById("botaoEntrar");
const Email = document.getElementById("email");
const Senha = document.getElementById("senha");
const mensagemErro = document.getElementById("mensagemErro");

botaoEntrar.addEventListener("click", (event) => {
  event.preventDefault();

  const usuario = Email.value;
  const senha = Senha.value;

  if (usuario === "thiago@gmail.com" && senha === "senha123") {
    mensagemErro.textContent = "";
    window.location.href = '../index.html';
  } else {
    mensagemErro.textContent = "Usuário ou senha incorretos. Tente novamente.";
  }
});

