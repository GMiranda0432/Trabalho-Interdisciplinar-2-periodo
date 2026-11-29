/* Núcleo — Registro de Competições
   Fonte única das modalidades. Para adicionar uma nova (ex.: corrida de bastão),
   basta incluir aqui sua subclasse e a descrição dos campos — formulários, filtros
   e instanciação passam a reconhecê-la automaticamente, sem refatorações. */
import Maratona from "../models/marat.js";
import TrailRunning from "../models/trail.js";

// Cada modalidade aponta para sua subclasse de Competicao e para os campos extras do formulário.
export const modalidades = [
  { tipo: "Maratona", nome: "Maratona", classe: Maratona, campos: [
    { nome: "objetivo", rotulo: "Objetivo", exemplo: "Ex.: Percurso urbano plano" },
    { nome: "fechamentoVias", rotulo: "Fechamento das vias", exemplo: "Ex.: 06:00 às 12:00" },
    { nome: "pontosHidratacao", rotulo: "Pontos de hidratação", tipo: "number", min: "0", step: "1" },
  ] },
  { tipo: "TrailRunning", nome: "Trail Running", classe: TrailRunning, campos: [
    { nome: "checkPoint", rotulo: "Check point", exemplo: "Ex.: CP1 - Mirante" },
    { nome: "grauDificuldade", rotulo: "Grau de dificuldade", exemplo: "Ex.: Difícil" },
    { nome: "climaEsperado", rotulo: "Clima esperado", exemplo: "Ex.: Sol com nuvens" },
  ] },
];

// Procura a definição de uma modalidade pelo seu tipo (usada no filtro e na instanciação).
export function buscarModalidade(tipo) {
  return modalidades.find((modalidade) => modalidade.tipo === tipo);
}

// Cria a subclasse correta (Maratona, TrailRunning, ...) a partir do tipo informado.
export function criarCompeticao(dados) {
  const definicao = buscarModalidade(dados.tipo);
  if (!definicao) throw new Error("O tipo de competição selecionado não está cadastrado.");
  return new definicao.classe(dados);
}

// Converte um registro em objeto de Competicao; aceita o formato antigo (horário único "início - fim").
export function hidratarCompeticao(dados) {
  let horarioInicio = dados.horarioInicio ?? "";
  let horarioFim = dados.horarioFim ?? "";
  if (!horarioInicio && dados.horario) {
    [horarioInicio, horarioFim = ""] = String(dados.horario).split(" - ");
  }
  return criarCompeticao({
    ...dados,
    horarioInicio,
    horarioFim,
    maxParticipantes: dados.maxParticipantes ?? 100,
  });
}
