/* Página Atletas — liga a AtletaView ao AtletaController (listagem + modal de exclusão) */
import AtletaView from "../views/atletaView.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { iniciarSite, notificar, tratarErroCarregamento } from "../nucleo/site.js";
const view = new AtletaView();
let atletaControl;
let inscricaoControl;
let idExclusao = null;
iniciarSite();

// Aplica busca e filtro antes de atualizar a tabela e o resumo da listagem.
function listar() {
  const busca = view.lerBusca();
  const modalidade = view.lerModalidade();
  let lista = modalidade ? atletaControl.filtrarPorModalidade(modalidade) : atletaControl.vetAtletas;
  if (busca) lista = lista.filter((a) => String(a.id).includes(busca));
  view.mostrarTabela(lista);
  view.mostrarResumo(lista.length, atletaControl.vetAtletas.length);
}

// Exclui o atleta e suas inscrições, persiste as listas e confirma a ação ao usuário.
function excluir() {
  const atletaRemovido = atletaControl.removerAtleta(idExclusao);
  const inscricoesRemovidas = inscricaoControl.removerDoAtleta(idExclusao);
  Armazenamento.salvar({
    atletas: atletaControl.vetAtletas,
    inscricoes: inscricaoControl.inscricoes,
  });
  view.fecharModal("#modalAtleta");
  listar();
  notificar(`Atleta ${atletaRemovido.nome} excluído.`, {
    tipo: "aviso",
    duracao: 7000,
    acao: () => {
      if (!atletaControl.restaurarAtleta(atletaRemovido)) {
        notificar("Não foi possível desfazer: o ID ou CPF já está em uso. As inscrições não foram restauradas.", { tipo: "erro" });
      } else {
        inscricaoControl.restaurar(inscricoesRemovidas);
        Armazenamento.salvar({
          atletas: atletaControl.vetAtletas,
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
  atletaControl = sistema.atletaControl;
  inscricaoControl = sistema.inscricaoControl;
  view.preencherModalidades("#filtroModalidade", "Todas as modalidades");
  listar();
  view.ligar("#buscaId", "input", listar);
  view.ligar("#filtroModalidade", "change", listar);
  view.delegar("#listaAtletas", "click", ".acao-excluir", (botao) => {
    idExclusao = Number(view.dado(botao, "id"));
    view.confirmarExclusao(view.dado(botao, "nome"));
  });
  view.ligar("#cancelarExclusao", "click", () => view.fecharModal("#modalAtleta"));
  view.ligar("#confirmarExclusao", "click", excluir);
}

iniciar().catch(tratarErroCarregamento);
