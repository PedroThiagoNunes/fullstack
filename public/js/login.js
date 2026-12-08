const btnLogin = document.getElementById("btnlogin");
const senha = document.getElementById("senha");
const email = document.getElementById("email");

btnLogin.addEventListener("click", function (event) {
    event.preventDefault(); 

    if (senha.value === "senha123" && email.value === "fulano@gmail.com") {
        window.location.href = "../public/index.html";
    } else {
        alert("E-mail ou senha incorretos");
    }
});