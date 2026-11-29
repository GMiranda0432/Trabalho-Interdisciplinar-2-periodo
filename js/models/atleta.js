/* Model Atleta — representa um atleta.
   Usa encapsulamento: os campos são privados (#) e só podem ser lidos/alterados
   pelos getters e setters. Este arquivo é só dados/regras: NÃO mexe no HTML. */
import { calcularIdade } from "../nucleo/utils.js";

class Atleta {
  #id;
  #nascimento;
  #cpf;
  #nome;
  #nacionalidade;
  #email;
  #modalidade;
  #peso;
  constructor(dados) {
    this.#id = Number(dados.id);
    this.#nascimento = dados.nascimento;
    this.#cpf = dados.cpf;
    this.#nome = dados.nome;
    this.#nacionalidade = dados.nacionalidade ?? "Brasileira";
    this.#email = dados.email;
    this.#modalidade = dados.modalidade;
    this.#peso = Number(dados.peso);
  }
  get id() {
    return this.#id;
  }
  set id(valor) {
    this.#id = valor;
  }
  get idade() {
    return calcularIdade(this.#nascimento);
  }
  get nascimento() {
    return this.#nascimento;
  }
  set nascimento(valor) {
    this.#nascimento = valor;
  }
  get cpf() {
    return this.#cpf;
  }
  set cpf(valor) {
    this.#cpf = valor;
  }
  get nome() {
    return this.#nome;
  }
  set nome(valor) {
    this.#nome = valor;
  }
  get nacionalidade() {
    return this.#nacionalidade;
  }
  set nacionalidade(valor) {
    this.#nacionalidade = valor;
  }
  get email() {
    return this.#email;
  }
  set email(valor) {
    this.#email = valor;
  }
  get modalidade() {
    return this.#modalidade;
  }
  set modalidade(valor) {
    this.#modalidade = valor;
  }
  get peso() {
    return this.#peso;
  }
  set peso(valor) {
    this.#peso = valor;
  }
  toJSON() {
    return {
      id: this.#id,
      nascimento: this.#nascimento,
      cpf: this.#cpf,
      nome: this.#nome,
      nacionalidade: this.#nacionalidade,
      email: this.#email,
      modalidade: this.#modalidade,
      peso: this.#peso,
    };
  }
  toString() {
    return `Atleta{id=${this.#id}, idade=${this.idade}, cpf='${this.#cpf}', nome='${this.#nome}', nacionalidade='${this.#nacionalidade}', email='${this.#email}', modalidade='${this.#modalidade}', peso=${this.#peso}}`;
  }
}

export default Atleta;
