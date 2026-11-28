/* Controller Atleta — guarda a lista de atletas e faz as operações de CRUD (criar, ler,
   atualizar, remover) e o filtro. É a camada de regra de negócio: NÃO mexe no HTML. */
class AtletaController {
  #vetAtletas = [];
  get vetAtletas() {
    return [...this.#vetAtletas];
  }

  // Compara CPFs apenas pelos dígitos e permite ignorar o atleta em edição.
  cpfEmUso(cpf, idIgnorado = null) {
    const cpfNormalizado = String(cpf ?? "").replace(/\D/g, "");
    return this.#vetAtletas.some((atleta) => {
      const mesmoAtleta = idIgnorado !== null && Number(atleta.id) === Number(idIgnorado);
      return !mesmoAtleta && String(atleta.cpf ?? "").replace(/\D/g, "") === cpfNormalizado;
    });
  }

  cadastrarAtleta(atleta) {
    this.#vetAtletas.push(atleta);
  }
  removerAtleta(id) {
    this.#vetAtletas = this.#vetAtletas.filter((atleta) => atleta.id !== id);
  }
  buscarAtleta(id) {
    return this.#vetAtletas.find((atleta) => atleta.id === id);
  }
  atualizarAtleta(id, atleta) {
    const edicao = this.#vetAtletas.findIndex((atleta) => atleta.id === id);
    if (edicao !== -1) {
      this.#vetAtletas[edicao] = atleta;
    }
  }
  filtrarPorModalidade(modalidade) {
    return this.#vetAtletas.filter((atleta) => atleta.modalidade === modalidade);
  }
  toString() {
    return `AtletaController{atletas=[${this.#vetAtletas.map((atleta) => atleta.toString()).join(", ")}]}`;
  }
}

export default AtletaController;
