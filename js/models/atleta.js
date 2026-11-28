/* Model Atleta — representa um atleta.
   Usa encapsulamento: os campos são privados (#) e só podem ser lidos/alterados
   pelos getters e setters. Este arquivo é só dados/regras: NÃO mexe no HTML. */
class Atleta {
  #id;
  #idade;
  #cpf;
  #nome;
  #email;
  #modalidade;
  #peso;
  constructor(id, idade, cpf, nome, email, modalidade, peso) {
    this.#id = id;
    this.#idade = idade;
    this.#cpf = cpf;
    this.#nome = nome;
    this.#email = email;
    this.#modalidade = modalidade;
    this.#peso = peso;
  }
  get id() {
    return this.#id;
  }
  set id(valor) {
    this.#id = valor;
  }
  get idade() {
    return this.#idade;
  }
  set idade(valor) {
    this.#idade = valor;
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
      idade: this.#idade,
      cpf: this.#cpf,
      nome: this.#nome,
      email: this.#email,
      modalidade: this.#modalidade,
      peso: this.#peso,
    };
  }
  toString() {
    return `Atleta{id=${this.#id}, idade=${this.#idade}, cpf='${this.#cpf}', nome='${this.#nome}', email='${this.#email}', modalidade='${this.#modalidade}', peso=${this.#peso}}`;
  }
}

export default Atleta;
