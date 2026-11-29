/* Controller Competicao — guarda a lista de competições e faz o CRUD e o filtro por tipo.
   Camada de regra de negócio: NÃO mexe no HTML. */
class CompeticaoController {
  #vetCompeticoes = [];
  get vetCompeticoes() {
    return [...this.#vetCompeticoes];
  }
  cadastrarCompeticao(comp) {
    if (this.buscarCompeticao(comp.id)) throw new Error("Já existe uma competição com este ID.");
    this.#vetCompeticoes.push(comp);
  }
  removerCompeticao(id) {
    const competicao = this.buscarCompeticao(id);
    this.#vetCompeticoes = this.#vetCompeticoes.filter((comp) => Number(comp.id) !== Number(id));
    return competicao;
  }
  restaurarCompeticao(competicao) {
    if (!competicao || this.buscarCompeticao(competicao.id)) return false;
    this.#vetCompeticoes.push(competicao);
    return true;
  }
  buscarCompeticao(id) {
    return this.#vetCompeticoes.find((comp) => Number(comp.id) === Number(id));
  }
  atualizarCompeticao(id, comp) {
    const edicao = this.#vetCompeticoes.findIndex((comp) => Number(comp.id) === Number(id));
    if (edicao !== -1) {
      this.#vetCompeticoes[edicao] = comp;
    }
  }
  filtrarPorTipo(tipo) {
    return this.#vetCompeticoes.filter((comp) => comp.tipo === tipo);
  }
  toString() {
    return `CompeticaoController{competicoes=[${this.#vetCompeticoes.map((comp) => comp.toString()).join(", ")}]}`;
  }
}

export default CompeticaoController;
