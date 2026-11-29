/* Model TrailRunning — SUBCLASSE de Competicao (herança).
   Tem os dados comuns da competição + os campos exclusivos do trail.
   Também sobrescreve a modalidade (polimorfismo). */
import Competicao from "./comp.js";

class TrailRunning extends Competicao {
  #checkPoint;
  #grauDificuldade;
  #climaEsperado;
  constructor(dados) {
    super(dados);
    this.#checkPoint = dados.checkPoint ?? "";
    this.#grauDificuldade = dados.grauDificuldade ?? "";
    this.#climaEsperado = dados.climaEsperado ?? "";
  }
  get checkPoint() {
    return this.#checkPoint;
  }
  set checkPoint(valor) {
    this.#checkPoint = valor;
  }
  get grauDificuldade() {
    return this.#grauDificuldade;
  }
  set grauDificuldade(valor) {
    this.#grauDificuldade = valor;
  }
  get climaEsperado() {
    return this.#climaEsperado;
  }
  set climaEsperado(valor) {
    this.#climaEsperado = valor;
  }
  get modalidade() {
    return "Trail Running";
  }
  get tipo() {
    return "TrailRunning";
  }
  toJSON() {
    return {
      ...super.toJSON(),
      tipo: "TrailRunning",
      checkPoint: this.#checkPoint,
      grauDificuldade: this.#grauDificuldade,
      climaEsperado: this.#climaEsperado,
    };
  }
  toString() {
    return `TrailRunning{${super.toString()}, checkPoint='${this.#checkPoint}', grauDificuldade='${this.#grauDificuldade}', climaEsperado='${this.#climaEsperado}'}`;
  }
}

export default TrailRunning;
