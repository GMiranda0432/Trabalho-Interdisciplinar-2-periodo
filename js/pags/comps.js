/* Página Competições — liga a CompView ao CompeticaoController (listagem + modal de exclusão) */
import CompView from "../views/compView.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { iniciarSite, notificar, tratarErroCarregamento } from "../nucleo/site.js";
const view = new CompView();
let compControl;
let inscricaoControl;
let idExclusao = null;
iniciarSite();

// Aplica busca e filtro antes de atualizar a tabela e o resumo da listagem.
function listar() {
  const busca = view.lerBusca();
  const tipo = view.lerTipoFiltro();
  let lista = tipo ? compControl.filtrarPorTipo(tipo) : compControl.vetCompeticoes;
  if (busca) lista = lista.filter((c) => String(c.id).includes(busca));
  view.mostrarTabela(lista);
  view.mostrarResumo(lista.length, compControl.vetCompeticoes.length);
}

// Exclui a competição e suas inscrições, persiste as listas e confirma a ação ao usuário.
function excluir() {
  const competicaoRemovida = compControl.removerCompeticao(idExclusao);
  const inscricoesRemovidas = inscricaoControl.removerDaCompeticao(idExclusao);
  Armazenamento.salvar({
    competicoes: compControl.vetCompeticoes,
    inscricoes: inscricaoControl.inscricoes,
  });
  view.fecharModal("#modalCompeticao");
  listar();
  notificar(`Competição ${competicaoRemovida.nome} excluída.`, {
    tipo: "aviso",
    duracao: 7000,
    acao: () => {
      if (!compControl.restaurarCompeticao(competicaoRemovida)) {
        notificar("Não foi possível desfazer: o ID da competição já está em uso. As inscrições não foram restauradas.", { tipo: "erro" });
      } else {
        inscricaoControl.restaurar(inscricoesRemovidas);
        Armazenamento.salvar({
          competicoes: compControl.vetCompeticoes,
          inscricoes: inscricaoControl.inscricoes,
        });
        listar();
        notificar("Exclusão desfeita.");
      }
    },
  });
}

// Carrega os dados, prepara a listagem e conecta os filtros e a confirmação de exclusão.
async function iniciar() {
  const sistema = await carregarSistema("../data/dados.json");
  compControl = sistema.compControl;
  inscricaoControl = sistema.inscricaoControl;
  view.preencherTipos("#filtroTipo", "Todas as modalidades");
  listar();
  view.ligar("#buscaId", "input", listar);
  view.ligar("#filtroTipo", "change", listar);
  view.delegar("#listaCompeticoes", "click", ".acao-excluir", (botao) => {
    idExclusao = Number(view.dado(botao, "id"));
    view.confirmarExclusao(view.dado(botao, "nome"));
  });
  view.ligar("#cancelarExclusao", "click", () => view.fecharModal("#modalCompeticao"));
  view.ligar("#confirmarExclusao", "click", excluir);
}

iniciar().catch(tratarErroCarregamento);
