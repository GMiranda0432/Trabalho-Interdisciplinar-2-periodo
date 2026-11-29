/* View (base) — camada de apresentação compartilhada.
   Concentra os acessos ao DOM (buscar elementos, ler valores, montar tabelas e selects)
   para que as Views filhas (AtletaView, CompView, InscricaoView) cuidem apenas do que é
   específico de cada tela. */
export class View {
  constructor(raiz = document) {
    this.raiz = raiz;
  }

  elemento(seletor) {
    return this.raiz.querySelector(seletor);
  }

  elementos(seletor) {
    return Array.from(this.raiz.querySelectorAll(seletor));
  }

  lerValor(seletor) {
    return this.elemento(seletor)?.value.trim() ?? "";
  }

  definirValor(seletor, valor) {
    const elemento = this.elemento(seletor);
    if (elemento) elemento.value = valor ?? "";
  }

  escrever(seletor, texto) {
    const elemento = this.elemento(seletor);
    if (elemento) elemento.textContent = texto ?? "";
  }

  exibir(seletor) {
    this.elemento(seletor)?.classList.remove("oculto");
  }

  ocultar(seletor) {
    this.elemento(seletor)?.classList.add("oculto");
  }

  alternarClasse(seletor, classe, ativo) {
    this.elemento(seletor)?.classList.toggle(classe, ativo);
  }

  abrirModal(seletor) {
    this.alternarClasse(seletor, "aberto", true);
  }

  fecharModal(seletor) {
    this.alternarClasse(seletor, "aberto", false);
  }

  ligar(seletor, evento, tratador) {
    this.elemento(seletor)?.addEventListener(evento, tratador);
  }

  delegar(seletor, evento, seletorAlvo, tratador) {
    this.elemento(seletor)?.addEventListener(evento, (eventoDelegado) => {
      const alvo = eventoDelegado.target.closest(seletorAlvo);
      if (alvo) tratador(alvo);
    });
  }

  dado(elemento, chave) {
    return elemento.dataset[chave];
  }

  lerIdDaUrl() {
    return Number(new URLSearchParams(window.location.search).get("id"));
  }

  preencherSelect(seletor, itens, opcaoNeutra) {
    const select = this.elemento(seletor);
    if (select) {
      select.replaceChildren();
      if (opcaoNeutra) {
        const opcao = document.createElement("option");
        opcao.value = "";
        opcao.textContent = opcaoNeutra;
        select.append(opcao);
      }
      itens.forEach((item) => select.append(item));
    }
  }

  preencherSelectDeObjetos(seletor, itens, opcaoNeutra) {
    const opcoes = itens.map((item) => {
      const opcao = document.createElement("option");
      opcao.value = item.id;
      opcao.textContent = item.nome;
      return opcao;
    });
    this.preencherSelect(seletor, opcoes, opcaoNeutra);
  }

  preencherTabela(seletor, itens, criarLinha, colspan, mensagemVazia) {
    const corpo = this.elemento(seletor);
    if (corpo) {
      if (itens.length) {
        corpo.replaceChildren(...itens.map(criarLinha));
      } else {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");
        celula.className = "tabela-vazia";
        celula.colSpan = colspan;
        celula.textContent = mensagemVazia;
        linha.append(celula);
        corpo.replaceChildren(linha);
      }
    }
  }

  criarLinha(valores) {
    const linha = document.createElement("tr");
    valores.forEach((valor) => {
      const celula = document.createElement("td");
      if (typeof Node !== "undefined" && valor instanceof Node) celula.append(valor);
      else celula.textContent = valor ?? "";
      linha.append(celula);
    });
    return linha;
  }
}
