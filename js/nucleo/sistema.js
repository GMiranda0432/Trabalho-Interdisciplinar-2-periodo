/* Núcleo — Sistema
   Monta a aplicação: cria os controllers, converte os dados carregados (JSON/localStorage)
   em objetos de model — compatibilizando registros antigos — e oferece os utilitários de
   cadastro e persistência usados pelas páginas. */
import Atleta from "../models/atleta.js";
import AtletaController from "../controllers/atletaControl.js";
import CompeticaoController from "../controllers/compControl.js";
import InscricaoController from "../controllers/inscricaoControl.js";
import { Armazenamento } from "./armazenamento.js";
import { dataLegada } from "./utils.js";
import { hidratarCompeticao } from "./registroCompeticoes.js";

// Cria um Atleta a partir dos dados; se faltar nascimento/nacionalidade (registro antigo), completa.
export function criarAtleta(dados) {
  const nascimento = dados.nascimento ?? dataLegada(dados.idade ?? 25);
  return new Atleta({
    ...dados,
    id: Number(dados.id),
    nascimento,
    nacionalidade: dados.nacionalidade ?? "Brasileira",
    peso: Number(dados.peso),
  });
}

// Carrega os dados e devolve os três controllers já preenchidos (atletas, competições e inscrições).
export async function carregarSistema(caminhoJson) {
  let dados;
  try {
    dados = await Armazenamento.carregar(caminhoJson);
  } catch (erro) {
    throw new Error(`Não foi possível carregar os dados (${caminhoJson}). Verifique se o servidor está em execução.`, { cause: erro });
  }

  const atletaControl = new AtletaController();
  const compControl = new CompeticaoController();
  (dados.atletas ?? []).forEach((atleta) => atletaControl.cadastrarAtleta(criarAtleta(atleta)));
  (dados.competicoes ?? []).forEach((competicao) => compControl.cadastrarCompeticao(hidratarCompeticao(competicao)));
  const inscricaoControl = new InscricaoController(dados.inscricoes);
  dados.inscricoes = inscricaoControl.inscricoes;
  return { dados, atletaControl, compControl, inscricaoControl };
}

// Salva no localStorage o estado atual dos três controllers.
export function salvarSistema({ atletaControl, compControl, inscricaoControl }) {
  Armazenamento.salvar({
    atletas: atletaControl?.vetAtletas,
    competicoes: compControl?.vetCompeticoes,
    inscricoes: inscricaoControl?.inscricoes,
  });
}
