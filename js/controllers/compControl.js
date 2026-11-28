/* Controller Competicao — guarda a lista de competições e faz o CRUD e o filtro por tipo.
   Camada de regra de negócio: NÃO mexe no HTML. */
class CompeticaoController {
  #vetCompeticoes = [];
  get vetCompeticoes() {
    return [...this.#vetCompeticoes];
  }
  cadastrarCompeticao(comp) {
    this.#vetCompeticoes.push(comp);
  }
  removerCompeticao(id) {
    this.#vetCompeticoes = this.#vetCompeticoes.filter((comp) => comp.id !== id);
  }
  buscarCompeticao(id) {
    return this.#vetCompeticoes.find((comp) => comp.id === id);
  }
  atualizarCompeticao(id, comp) {
    const edicao = this.#vetCompeticoes.findIndex((comp) => comp.id === id);
    if (edicao !== -1) {
      this.#vetCompeticoes[edicao] = comp;
    }
  }
  filtrarPorTipo(tipo) {
    return this.#vetCompeticoes.filter((comp) => comp.constructor.name === tipo);
  }
  toString() {
    return `CompeticaoController{competicoes=[${this.#vetCompeticoes.map((comp) => comp.toString()).join(", ")}]}`;
  }
}

export default CompeticaoController;
