/* Núcleo — Site
   Elementos compartilhados por todas as páginas: menu lateral, notificações com ação de
   desfazer, central de ajuda e atalhos de teclado. Fora das Views, é a única parte que
   manipula o DOM. */
const caminhos = [
  ["Visão Geral", "index.html", "Alt+1", "bi-grid-1x2"],
  ["Atletas", "pags/atletas.html", "Alt+2", "bi-people"],
  ["Competições", "pags/comps.html", "Alt+3", "bi-trophy"],
  ["Relatórios", "pags/relatorio.html", "Alt+4", "bi-bar-chart-line"],
];
let toastAtual;

export function urlDaPagina(caminho) {
  return new URL(`../../${caminho}`, import.meta.url).href;
}

function criarLinkMenu(rotulo, caminho, atalho, iconeClasse) {
  const link = document.createElement("a");
  link.href = urlDaPagina(caminho);
  link.title = `${rotulo} (${atalho})`;
  const icone = document.createElement("i");
  icone.className = `bi ${iconeClasse}`;
  icone.setAttribute("aria-hidden", "true");
  const texto = document.createElement("span");
  texto.textContent = rotulo;
  link.append(icone, texto);
  const atual = new URL(link.href).pathname === window.location.pathname;
  if (atual) link.classList.add("ativo");
  return link;
}

function criarMenu() {
  const destino = document.querySelector("#sidebarMount");
  if (destino) {
    const logo = document.createElement("div");
    logo.className = "logo";
    const nome = document.createElement("div");
    nome.className = "logo-text";
    nome.textContent = "Pangeia";
    const barra = document.createElement("span");
    barra.className = "barra-amarela";
    barra.setAttribute("aria-hidden", "true");
    const subtitulo = document.createElement("p");
    subtitulo.className = "subtitulo";
    subtitulo.textContent = "Gestão inteligente de corridas e atletas.";
    logo.append(nome, barra, subtitulo);

    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Navegação principal");
    const lista = document.createElement("ul");
    lista.className = "menu";
    caminhos.forEach(([rotulo, caminho, atalho, iconeClasse]) => {
      const item = document.createElement("li");
      item.append(criarLinkMenu(rotulo, caminho, atalho, iconeClasse));
      lista.append(item);
    });
    nav.append(lista);
    const ajuda = document.createElement("button");
    ajuda.className = "btn btn-secundario btn-ajuda";
    ajuda.type = "button";
    ajuda.textContent = "Central de ajuda";
    ajuda.addEventListener("click", abrirAjuda);
    destino.replaceChildren(logo, nav, ajuda);
  }
}

function garantirHostNotificacao() {
  let host = document.querySelector("#notificacoes");
  if (!host) {
    host = document.createElement("div");
    host.id = "notificacoes";
    host.className = "notificacoes";
    host.setAttribute("aria-live", "polite");
    host.setAttribute("aria-atomic", "true");
    document.body.append(host);
  }
  return host;
}

export function notificar(mensagem, { tipo = "sucesso", acao, rotuloAcao = "Desfazer", duracao = 4000 } = {}) {
  const host = garantirHostNotificacao();
  // Remove a notificação anterior (e cancela o timer dela) antes de mostrar a nova.
  if (toastAtual) {
    clearTimeout(toastAtual.timer);
    toastAtual.remove();
  }
  const toast = document.createElement("div");
  toast.className = `notificacao notificacao-${tipo}`;
  const texto = document.createElement("p");
  texto.textContent = mensagem;
  toast.append(texto);
  if (acao) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "notificacao-acao";
    botao.textContent = rotuloAcao;
    botao.addEventListener("click", () => {
      clearTimeout(toast.timer);
      toast.remove();
      if (toastAtual === toast) toastAtual = null;
      acao();
    }, { once: true });
    toast.append(botao);
  }
  host.append(toast);
  toastAtual = toast;
  toast.timer = window.setTimeout(() => {
    toast.remove();
    if (toastAtual === toast) toastAtual = null;
  }, duracao);
}

export function notificarDepoisDaNavegacao(url, mensagem, tipo = "sucesso") {
  sessionStorage.setItem("pangeia-aviso", JSON.stringify({ mensagem, tipo }));
  window.location.href = url;
}

function mostrarAvisoPendente() {
  const salvo = sessionStorage.getItem("pangeia-aviso");
  if (salvo) {
    sessionStorage.removeItem("pangeia-aviso");
    try {
      const aviso = JSON.parse(salvo);
      notificar(aviso.mensagem, { tipo: aviso.tipo });
    } catch {
      sessionStorage.removeItem("pangeia-aviso");
    }
  }
}

function criarAjuda() {
  if (!document.querySelector("#modalAjuda")) {
    const dialogo = document.createElement("dialog");
    dialogo.id = "modalAjuda";
    dialogo.className = "modal-ajuda";
    const cabecalho = document.createElement("header");
    const titulo = document.createElement("h2");
    titulo.textContent = "Central de ajuda";
    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "btn btn-secundario";
    fechar.textContent = "Fechar";
    fechar.addEventListener("click", () => dialogo.close());
    cabecalho.append(titulo, fechar);

    const texto = document.createElement("p");
    texto.textContent = "Use a navegação para gerenciar atletas, competições, inscrições e relatórios. As ações de exclusão podem ser desfeitas pela notificação por até 7 segundos.";
    const subtitulo = document.createElement("h3");
    subtitulo.textContent = "Atalhos de teclado";
    const lista = document.createElement("ul");
    [
      ["Alt + 1", "Abrir Visão Geral"],
      ["Alt + 2", "Abrir Atletas"],
      ["Alt + 3", "Abrir Competições"],
      ["Alt + 4", "Abrir Relatórios"],
      ["Ctrl + /", "Abrir esta central de ajuda"],
      ["Esc", "Fechar a central de ajuda"],
    ].forEach(([atalho, descricao]) => {
      const item = document.createElement("li");
      const codigo = document.createElement("kbd");
      codigo.textContent = atalho;
      item.append(codigo, document.createTextNode(` ${descricao}`));
      lista.append(item);
    });
    dialogo.append(cabecalho, texto, subtitulo, lista);
    dialogo.addEventListener("click", (evento) => {
      if (evento.target === dialogo) dialogo.close();
    });
    document.body.append(dialogo);
  }
}

function abrirAjuda() {
  criarAjuda();
  document.querySelector("#modalAjuda")?.showModal();
}

export function iniciarSite() {
  criarMenu();
  criarAjuda();
  garantirHostNotificacao();
  mostrarAvisoPendente();
  document.addEventListener("keydown", (evento) => {
    if (evento.ctrlKey && evento.key === "/") {
      evento.preventDefault();
      abrirAjuda();
    } else if (evento.altKey && ["1", "2", "3", "4"].includes(evento.key)) {
      evento.preventDefault();
      const destino = caminhos[Number(evento.key) - 1][1];
      window.location.href = urlDaPagina(destino);
    }
  });
}

export function tratarErroCarregamento(erro) {
  console.error("Falha ao inicializar a página:", erro);
  notificar(erro?.message ?? "Falha ao carregar os dados. Recarregue a página.", { tipo: "erro", duracao: 7000 });
}
