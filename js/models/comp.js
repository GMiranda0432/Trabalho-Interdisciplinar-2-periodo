/* Model Competicao — a SUPERCLASSE das corridas (Maratona e Trail Running herdam dela).
   Guarda só os dados que TODA competição tem. Os campos são privados (encapsulamento)
   e o acesso é só via getters/setters. Não mexe no HTML. */
class Competicao {
  #id;
  #horario;
  #data;
  #nome;
  #local;
  #distancia;
  #altimetria;
  #maxParticipantes;
  #horarioInicio;
  #horarioFim;
  constructor(dados) {
    this.#id = Number(dados.id);
    this.#horarioInicio = dados.horarioInicio ?? "";
    this.#horarioFim = dados.horarioFim ?? "";
    this.#horario = dados.horario ?? "";
    this.#data = dados.data;
    this.#nome = dados.nome;
    this.#local = dados.local;
    this.#distancia = Number(dados.distancia);
    this.#altimetria = Number(dados.altimetria) || 0;
    this.#maxParticipantes = Number(dados.maxParticipantes) || 100;
  }
  get id() {
    return this.#id;
  }
  set id(valor) {
    this.#id = valor;
  }
  get horario() {
    if (this.#horarioInicio && this.#horarioFim) return `${this.#horarioInicio} - ${this.#horarioFim}`;
    return this.#horarioInicio || this.#horario;
  }
  set horario(valor) {
    this.#horario = valor;
  }
  get horarioInicio() {
    return this.#horarioInicio || String(this.#horario).split(" - ")[0] || "";
  }
  get horarioFim() {
    return this.#horarioFim || String(this.#horario).split(" - ")[1] || "";
  }
  get data() {
    return this.#data;
  }
  set data(valor) {
    this.#data = valor;
  }
  get nome() {
    return this.#nome;
  }
  set nome(valor) {
    this.#nome = valor;
  }
  get local() {
    return this.#local;
  }
  set local(valor) {
    this.#local = valor;
  }
  get distancia() {
    return this.#distancia;
  }
  set distancia(valor) {
    this.#distancia = valor;
  }
  get altimetria() {
    return this.#altimetria;
  }
  set altimetria(valor) {
    this.#altimetria = Number(valor);
  }
  get maxParticipantes() {
    return this.#maxParticipantes;
  }
  set maxParticipantes(valor) {
    this.#maxParticipantes = Number(valor);
  }
  get modalidade() {
    return "Maratona";
  }
  get tipo() {
    return "Maratona";
  }
  toJSON() {
    return {
      id: this.#id,
      horarioInicio: this.horarioInicio,
      horarioFim: this.horarioFim,
      data: this.#data,
      nome: this.#nome,
      local: this.#local,
      distancia: this.#distancia,
      altimetria: this.#altimetria,
      maxParticipantes: this.#maxParticipantes,
    };
  }
  toString() {
    return `Competicao{id=${this.#id}, horario='${this.horario}', data='${this.#data}', nome='${this.#nome}', local='${this.#local}', distancia=${this.#distancia}, altimetria=${this.#altimetria}, maxParticipantes=${this.#maxParticipantes}}`;
  }
}

export default Competicao;
