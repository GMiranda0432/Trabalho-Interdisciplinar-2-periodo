/*
 * MODEL (camada de modelo / domínio)
 * Classes encapsuladas: os dados ficam em atributos privados (#) e o acesso
 * é feito por getters e setters (ocultamento de informação).
 * Competicao é a superclasse; Maratona e TrailRunning são subclasses (herança).
 * Cada classe possui seu toString(); as subclasses reutilizam super.toString().
 */

class Atleta {

    #id;
    #nome;
    #idade;
    #documento;
    #nacionalidade;
    #modalidade;

    constructor(id, nome, idade, documento, nacionalidade, modalidade) {
        this.#id = Number(id);
        this.#nome = nome;
        this.#idade = Number(idade);
        this.#documento = documento;
        this.#nacionalidade = nacionalidade;
        this.#modalidade = modalidade;
    }

    get id() {
        return this.#id;
    }

    set id(valor) {
        this.#id = Number(valor);
    }

    get nome() {
        return this.#nome;
    }

    set nome(valor) {
        this.#nome = valor;
    }

    get idade() {
        return this.#idade;
    }

    set idade(valor) {
        this.#idade = Number(valor);
    }

    get documento() {
        return this.#documento;
    }

    set documento(valor) {
        this.#documento = valor;
    }

    get nacionalidade() {
        return this.#nacionalidade;
    }

    set nacionalidade(valor) {
        this.#nacionalidade = valor;
    }

    get modalidade() {
        return this.#modalidade;
    }

    set modalidade(valor) {
        this.#modalidade = valor;
    }

    toString() {
        return "Atleta{id=" + this.#id + ", nome='" + this.#nome + "', idade=" + this.#idade +
            ", documento='" + this.#documento + "', nacionalidade='" + this.#nacionalidade +
            "', modalidade='" + this.#modalidade + "'}";
    }

    toJSON() {
        return {
            id: this.#id,
            nome: this.#nome,
            idade: this.#idade,
            documento: this.#documento,
            nacionalidade: this.#nacionalidade,
            modalidade: this.#modalidade
        };
    }
}

class Competicao {

    #id;
    #nome;
    #local;
    #data;
    #horarioInicio;
    #horarioFim;
    #distancia;
    #maxParticipantes;

    constructor(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim) {
        this.#id = Number(id);
        this.#nome = nome;
        this.#local = local;
        this.#data = data;
        this.#distancia = Number(distancia);
        this.#maxParticipantes = Number(maxParticipantes);
        this.#horarioInicio = horarioInicio;
        this.#horarioFim = horarioFim;
    }

    get id() {
        return this.#id;
    }

    set id(valor) {
        this.#id = Number(valor);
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

    get data() {
        return this.#data;
    }

    set data(valor) {
        this.#data = valor;
    }

    get horarioInicio() {
        return this.#horarioInicio;
    }

    set horarioInicio(valor) {
        this.#horarioInicio = valor;
    }

    get horarioFim() {
        return this.#horarioFim;
    }

    set horarioFim(valor) {
        this.#horarioFim = valor;
    }

    get distancia() {
        return this.#distancia;
    }

    set distancia(valor) {
        this.#distancia = Number(valor);
    }

    get maxParticipantes() {
        return this.#maxParticipantes;
    }

    set maxParticipantes(valor) {
        this.#maxParticipantes = Number(valor);
    }

    /* Sobrescrito nas subclasses (polimorfismo). */
    get modalidade() {
        return "Competição";
    }

    /* Campos específicos de cada modalidade. A superclasse devolve um valor
       neutro e cada subclasse sobrescreve o seu (polimorfismo). */
    get pontosHidratacao() {
        return 0;
    }

    get grauDificuldade() {
        return "";
    }

    get objetivos() {
        return "";
    }

    get quantidadeCheckpoints() {
        return 0;
    }

    toString() {
        return "Competicao{id=" + this.#id + ", nome='" + this.#nome + "', local='" + this.#local +
            "', data='" + this.#data + "', horarioInicio='" + this.#horarioInicio +
            "', horarioFim='" + this.#horarioFim + "', distancia=" + this.#distancia +
            ", maxParticipantes=" + this.#maxParticipantes + "}";
    }

    toJSON() {
        return {
            id: this.#id,
            nome: this.#nome,
            local: this.#local,
            data: this.#data,
            horarioInicio: this.#horarioInicio,
            horarioFim: this.#horarioFim,
            distancia: this.#distancia,
            maxParticipantes: this.#maxParticipantes
        };
    }
}

class Maratona extends Competicao {

    #pontosHidratacao;
    #objetivos;

    constructor(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim, pontosHidratacao, objetivos) {
        super(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim);
        this.#pontosHidratacao = Number(pontosHidratacao);
        this.#objetivos = objetivos;
    }

    get pontosHidratacao() {
        return this.#pontosHidratacao;
    }

    set pontosHidratacao(valor) {
        this.#pontosHidratacao = Number(valor);
    }

    get objetivos() {
        return this.#objetivos;
    }

    set objetivos(valor) {
        this.#objetivos = valor;
    }

    /* Sobrescrita: usa a modalidade específica (polimorfismo). */
    get modalidade() {
        return "Maratona";
    }

    /* Reutiliza o toString() da superclasse. */
    toString() {
        return "Maratona{" + super.toString() + ", pontosHidratacao=" + this.#pontosHidratacao +
            ", objetivos='" + this.#objetivos + "'}";
    }

    toJSON() {
        return {
            tipo: "Maratona",
            id: this.id,
            nome: this.nome,
            local: this.local,
            data: this.data,
            horarioInicio: this.horarioInicio,
            horarioFim: this.horarioFim,
            distancia: this.distancia,
            maxParticipantes: this.maxParticipantes,
            pontosHidratacao: this.#pontosHidratacao,
            objetivos: this.#objetivos
        };
    }
}

class TrailRunning extends Competicao {

    #grauDificuldade;
    #quantidadeCheckpoints;

    constructor(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim, grauDificuldade, quantidadeCheckpoints) {
        super(id, nome, local, data, distancia, maxParticipantes, horarioInicio, horarioFim);
        this.#grauDificuldade = grauDificuldade;
        this.#quantidadeCheckpoints = Number(quantidadeCheckpoints);
    }

    get grauDificuldade() {
        return this.#grauDificuldade;
    }

    set grauDificuldade(valor) {
        this.#grauDificuldade = valor;
    }

    get quantidadeCheckpoints() {
        return this.#quantidadeCheckpoints;
    }

    set quantidadeCheckpoints(valor) {
        this.#quantidadeCheckpoints = Number(valor);
    }

    /* Sobrescrita: usa a modalidade específica (polimorfismo). */
    get modalidade() {
        return "Trail Running";
    }

    /* Reutiliza o toString() da superclasse. */
    toString() {
        return "TrailRunning{" + super.toString() + ", grauDificuldade='" + this.#grauDificuldade +
            "', quantidadeCheckpoints=" + this.#quantidadeCheckpoints + "}";
    }

    toJSON() {
        return {
            tipo: "TrailRunning",
            id: this.id,
            nome: this.nome,
            local: this.local,
            data: this.data,
            horarioInicio: this.horarioInicio,
            horarioFim: this.horarioFim,
            distancia: this.distancia,
            maxParticipantes: this.maxParticipantes,
            grauDificuldade: this.#grauDificuldade,
            quantidadeCheckpoints: this.#quantidadeCheckpoints
        };
    }
}

/* Associação entre Atleta e Competicao. */
class Inscricao {

    #atletaId;
    #competicaoId;

    constructor(atletaId, competicaoId) {
        this.#atletaId = Number(atletaId);
        this.#competicaoId = Number(competicaoId);
    }

    get atletaId() {
        return this.#atletaId;
    }

    set atletaId(valor) {
        this.#atletaId = Number(valor);
    }

    get competicaoId() {
        return this.#competicaoId;
    }

    set competicaoId(valor) {
        this.#competicaoId = Number(valor);
    }

    toString() {
        return "Inscricao{atletaId=" + this.#atletaId + ", competicaoId=" + this.#competicaoId + "}";
    }

    toJSON() {
        return {
            atletaId: this.#atletaId,
            competicaoId: this.#competicaoId
        };
    }
}

export { Atleta, Competicao, Maratona, TrailRunning, Inscricao };
