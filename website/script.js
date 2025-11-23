document.getElementById("btnEntrar").addEventListener("click", function(event) {
    event.preventDefault(); // evita o formulário atualizar a página

    let senha = document.getElementById("password").value;

    if (senha === "1234") {
        window.location.href = "home.html"; // página que você quer abrir
    } else {
        alert("Senha incorreta!");
    }
});
