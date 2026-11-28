/* Model Inscricao — entidade associativa entre Atleta e Competicao.
   Representa a "tabela associativa" prevista no diagrama de classes:
   cada Inscricao vincula um atleta (atletaId) a uma competição (competicaoId).
   É encapsulada (campos privados #) e possui toString(), como as demais classes. */
class Inscricao {
  #competicaoId;
  #atletaId;
  constructor(competicaoId, atletaId) {
    this.#competicaoId = Number(competicaoId);
    this.#atletaId = Number(atletaId);
  }
  get competicaoId() {
    return this.#competicaoId;
  }
  set competicaoId(valor) {
    this.#competicaoId = Number(valor);
  }
  get atletaId() {
    return this.#atletaId;
  }
  set atletaId(valor) {
    this.#atletaId = Number(valor);
  }
  toJSON() {
    return {
      competicaoId: this.#competicaoId,
      atletaId: this.#atletaId,
    };
  }
  toString() {
    return `Inscricao{competicaoId=${this.#competicaoId}, atletaId=${this.#atletaId}}`;
  }
}

export default Inscricao;
