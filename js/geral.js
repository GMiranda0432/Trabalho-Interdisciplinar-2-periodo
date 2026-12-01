/*
 * Controller da página "Geral" (tela inicial).
 * Usa somente o carregamento de sistema já existente para exibir os totais
 * de atletas e competições. Não altera nenhuma regra de negócio.
 */

import { Visao } from "./visao.js";
import { carregarSistema } from "./controle.js";

const visao = new Visao();

function iniciar() {
    const sistema = carregarSistema();
    visao.escrever("#quantidadeAtletas", sistema.atletaControl.atletas.length);
    visao.escrever("#quantidadeCompeticoes", sistema.compControl.competicoes.length);
}

iniciar();
