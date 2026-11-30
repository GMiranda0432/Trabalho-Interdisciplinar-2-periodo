import { View } from "./view.js";
import { calcularIdade, mascararCpf } from "../nucleo/utils.js";
import { modalidades } from "../nucleo/registroCompeticoes.js";

/* View do Atleta — herda a View base (js/views/view.js) e só cuida do DOM.
   Ou seja: é a única camada que lê e escreve no HTML desta tela. */
class AtletaView extends View {
  lerIdAtleta() {
    return Number(this.lerValor("#atletaId"));
  }
  lerAtleta() {
    const nascimento = this.lerValor("#atletaNascimento");
    return {
      nascimento,
      idade: calcularIdade(nascimento),
      cpf: mascararCpf(this.lerValor("#atletaCpf")),
      nome: this.lerValor("#atletaNome"),
      nacionalidade: this.lerValor("#atletaNacionalidade"),
      email: this.lerValor("#atletaEmail"),
      modalidade: this.lerValor("#atletaModalidade"),
      peso: Number(this.lerValor("#atletaPeso")),
    };
  }
  aplicarMascaraCpf() {
    this.ligar("#atletaCpf", "input", () => {
      const campo = this.elemento("#atletaCpf");
      if (campo) campo.value = mascararCpf(campo.value);
    });
  }
  lerBusca() {
    return this.lerValor("#buscaId");
  }

  lerModalidade() {
    return this.lerValor("#filtroModalidade");
  }
  preencherModalidades(seletor, neutra) {
    const opcoes = modalidades.map((modalidade) => {
      const opcao = document.createElement("option");
      opcao.value = modalidade.nome;
      opcao.textContent = modalidade.nome;
      return opcao;
    });
    this.preencherSelect(seletor, opcoes, neutra);
  }
  preencherAtleta(atleta) {
    this.definirValor("#atletaId", atleta.id);
    this.definirValor("#atletaNome", atleta.nome);
    this.definirValor("#atletaCpf", atleta.cpf);
    this.definirValor("#atletaNascimento", atleta.nascimento);
    this.definirValor("#atletaNacionalidade", atleta.nacionalidade);
    this.definirValor("#atletaEmail", atleta.email);
    this.definirValor("#atletaModalidade", atleta.modalidade);
    this.definirValor("#atletaPeso", atleta.peso);
  }
  mostrarTabela(atletas) {
    this.preencherTabela("#listaAtletas", atletas, (atleta) => {
      const editar = document.createElement("a");
      editar.className = "acao acao-editar";
      editar.href = `editAtleta.html?id=${encodeURIComponent(atleta.id)}`;
      editar.setAttribute("aria-label", `Editar atleta ${atleta.nome}`);
      editar.title = `Editar atleta ${atleta.nome}`;
      const iconeEditar = document.createElement("i");
      iconeEditar.className = "bi bi-pencil";
      iconeEditar.setAttribute("aria-hidden", "true");
      editar.append(iconeEditar);
      const excluir = document.createElement("button");
      excluir.className = "acao acao-excluir";
      excluir.type = "button";
      excluir.dataset.id = atleta.id;
      excluir.dataset.nome = atleta.nome;
      excluir.setAttribute("aria-label", `Excluir atleta ${atleta.nome}`);
      excluir.title = `Excluir atleta ${atleta.nome}`;
      const iconeExcluir = document.createElement("i");
      iconeExcluir.className = "bi bi-trash3";
      iconeExcluir.setAttribute("aria-hidden", "true");
      excluir.append(iconeExcluir);
      const acoes = document.createElement("div");
      acoes.className = "col-acoes";
      acoes.append(editar, excluir);
      return this.criarLinha([atleta.id, atleta.nome, atleta.cpf, atleta.idade, atleta.nacionalidade, atleta.modalidade, acoes]);
    }, 7, "Nenhum atleta encontrado.");
  }

  mostrarResumo(exibidos, total) {
    this.escrever("#resumoAtletas", `Exibindo ${exibidos} de ${total} atletas`);
  }
  confirmarExclusao(nome) {
    this.escrever("#mensagemExclusao", `Deseja realmente excluir ${nome}?`);
    this.abrirModal("#modalAtleta");
  }
}

export default AtletaView;
