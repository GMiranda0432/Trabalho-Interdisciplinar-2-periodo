const ROTAS_ATALHO = {
    "1": "index.html",
    "2": "atletas.html",
    "3": "competicoes.html",
    "4": "inscricao.html",
    "5": "relatorio.html",
    "6": "ajuda.html"
};

window.addEventListener("keydown", function (event) {
    if (event.altKey && !event.target.matches("input, textarea, select")) {
        const destino = ROTAS_ATALHO[event.key];
        if (destino) {
            window.location.href = destino;
        }
    }
});
