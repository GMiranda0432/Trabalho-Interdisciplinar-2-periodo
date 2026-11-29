/* Controller Inscrição — cuida da lista associativa atleta × competição.
   É a camada de regra de negócio da associação: valida a modalidade, impede duplicatas,
   respeita o limite de vagas e permite remover/restaurar inscrições. Não mexe no HTML. */
import Inscricao from "../models/inscricao.js";

class InscricaoController {
  #inscricoes;

  constructor(inscricoes = []) {
    const chaves = new Set();
    this.#inscricoes = inscricoes.reduce((lista, item) => {
      const chave = `${Number(item.competicaoId)}:${Number(item.atletaId)}`;
      if (!chaves.has(chave)) {
        chaves.add(chave);
        lista.push(item instanceof Inscricao ? item : new Inscricao(item.competicaoId, item.atletaId));
      }
      return lista;
    }, []);
  }

  get inscricoes() {
    return [...this.#inscricoes];
  }

  contarInscritos(competicaoId) {
    return this.#inscricoes.filter((item) => item.competicaoId === Number(competicaoId)).length;
  }

  atletasDaCompeticao(competicaoId, atletaController) {
    return this.#inscricoes
      .filter((item) => item.competicaoId === Number(competicaoId))
      .map((item) => atletaController.buscarAtleta(item.atletaId))
      .filter(Boolean);
  }

  competicoesDoAtleta(atletaId, competicaoController) {
    return this.#inscricoes
      .filter((item) => item.atletaId === Number(atletaId))
      .map((item) => competicaoController.buscarCompeticao(item.competicaoId))
      .filter(Boolean);
  }

  inscrever(competicao, atletas) {
    const existentes = new Set(
      this.#inscricoes
        .filter((item) => item.competicaoId === Number(competicao.id))
        .map((item) => item.atletaId)
    );
    const compativeis = atletas.filter((atleta) => atleta.modalidade === competicao.modalidade);
    const idsSelecionados = new Set();
    const novos = compativeis.filter((atleta) => {
      const id = Number(atleta.id);
      if (existentes.has(id) || idsSelecionados.has(id)) return false;
      idsSelecionados.add(id);
      return true;
    });
    const vagas = Math.max(0, competicao.maxParticipantes - existentes.size);
    const aceitos = novos.slice(0, vagas);
    aceitos.forEach((atleta) => this.#inscricoes.push(new Inscricao(competicao.id, atleta.id)));
    return {
      novas: aceitos.length,
      duplicadas: compativeis.length - idsSelecionados.size,
      incompativeis: atletas.length - compativeis.length,
      semVaga: Math.max(0, novos.length - aceitos.length),
      total: this.contarInscritos(competicao.id),
    };
  }

  removerDoAtleta(atletaId) {
    const removidas = this.#inscricoes.filter((item) => item.atletaId === Number(atletaId));
    this.#inscricoes = this.#inscricoes.filter((item) => item.atletaId !== Number(atletaId));
    return removidas;
  }

  removerDaCompeticao(competicaoId) {
    const removidas = this.#inscricoes.filter((item) => item.competicaoId === Number(competicaoId));
    this.#inscricoes = this.#inscricoes.filter((item) => item.competicaoId !== Number(competicaoId));
    return removidas;
  }

  restaurar(inscricoes) {
    inscricoes.forEach((item) => {
      const duplicada = this.#inscricoes.some((atual) => (
        atual.competicaoId === Number(item.competicaoId) && atual.atletaId === Number(item.atletaId)
      ));
      if (!duplicada) this.#inscricoes.push(new Inscricao(item.competicaoId, item.atletaId));
    });
  }

  toString() {
    return `InscricaoController{inscricoes=[${this.#inscricoes.map((inscricao) => inscricao.toString()).join(", ")}]}`;
  }
}

export default InscricaoController;
