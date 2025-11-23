if (document.getElementById("btnSair")) {
    document.getElementById("btnSair").addEventListener("click", function(event) {
        event.preventDefault();
        window.location.href = "index.html"; // redireciona para a página de login
    });
}

if (document.getElementById("btnCandidatos")) {
    document.getElementById("btnCandidatos").addEventListener("click", function(event) {
        event.preventDefault();
        window.location.href = "candidatos.html"; // redireciona para a página de candidatos
    });
}