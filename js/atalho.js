window.addEventListener("keydown", function (event) {
    if (event.altKey && !event.target.matches("input, textarea, select")) {
        if (event.key === "1") {
            window.location.href = "index.html";
        } else if (event.key === "2") {
            window.location.href = "atletas.html";
        } else if (event.key === "3") {
            window.location.href = "competicoes.html";
        } else if (event.key === "4") {
            window.location.href = "inscricao.html";
        } else if (event.key === "5") {
            window.location.href = "relatorio.html";
        } else if (event.key === "6") {
            window.location.href = "ajuda.html";
        }
    }
});
