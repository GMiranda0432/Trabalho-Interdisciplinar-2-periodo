/* Model Maratona — SUBCLASSE de Competicao (herança).
   Tem os dados comuns da competição (via "super") + os campos exclusivos da maratona. */
import Competicao from "./comp.js";

class Maratona extends Competicao {
  #objetivo;
  #fechamentoVias;
  #pontosHidratacao;
  constructor(dados) {
    super(dados);
    this.#objetivo = dados.objetivo ?? "";
    this.#fechamentoVias = dados.fechamentoVias ?? "";
    this.#pontosHidratacao = Number(dados.pontosHidratacao) || 0;
  }
  get objetivo() {
    return this.#objetivo;
  }
  set objetivo(valor) {
    this.#objetivo = valor;
  }
  get fechamentoVias() {
    return this.#fechamentoVias;
  }
  set fechamentoVias(valor) {
    this.#fechamentoVias = valor;
  }
  get pontosHidratacao() {
    return this.#pontosHidratacao;
  }
  set pontosHidratacao(valor) {
    this.#pontosHidratacao = valor;
  }
  get tipo() {
    return "Maratona";
  }
  get modalidade() {
    return "Maratona";
  }
  toJSON() {
    return {
      ...super.toJSON(),
      tipo: "Maratona",
      objetivo: this.#objetivo,
      fechamentoVias: this.#fechamentoVias,
      pontosHidratacao: this.#pontosHidratacao,
    };
  }
  toString() {
    return `Maratona{${super.toString()}, objetivo='${this.#objetivo}', fechamentoVias='${this.#fechamentoVias}', pontosHidratacao=${this.#pontosHidratacao}}`;
  }
}

export default Maratona;
