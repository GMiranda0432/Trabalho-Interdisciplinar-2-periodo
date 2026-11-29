/* Página Edição de Competições — carrega a competição da URL, valida, atualiza e persiste */
import CompView from "../views/compView.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { criarCompeticao } from "../nucleo/registroCompeticoes.js";
import { validarCompeticao } from "../nucleo/utils.js";
import { iniciarSite, notificar, notificarDepoisDaNavegacao, tratarErroCarregamento } from "../nucleo/site.js";
const view = new CompView();
iniciarSite();

// Carrega a competição indicada na URL e conecta a validação e persistência da edição.
async function iniciar() {
  const { atletaControl, compControl, inscricaoControl } = await carregarSistema("../data/dados.json");
  const id = view.lerIdDaUrl();
  const comp = compControl.buscarCompeticao(id);
  if (comp) {
    view.preencherCompeticao(comp);
    view.ligar("#tipo", "change", () => view.alternarCamposTipo());
    view.ligar("#formCompeticao", "submit", (e) => {
      e.preventDefault();
      const dados = view.lerCompeticao();
      const erro = validarCompeticao(dados);
      if (erro) {
        notificar(erro, { tipo: "erro" });
      } else {
        const idAtual = view.lerIdCompeticao();
        const inscritos = inscricaoControl.contarInscritos(idAtual);
        if (inscritos > dados.maxParticipantes) {
          notificar(`O limite não pode ser menor que os ${inscritos} atletas já inscritos.`, { tipo: "erro" });
        } else {
          const atualizada = criarCompeticao({ ...dados, id: idAtual });
          const modalidadeIncompativel = inscricaoControl
            .atletasDaCompeticao(idAtual, atletaControl)
            .some((atleta) => atleta.modalidade !== atualizada.modalidade);
          if (modalidadeIncompativel) {
            notificar("Não é possível alterar a modalidade: há atletas inscritos em outra modalidade.", { tipo: "erro" });
          } else {
            compControl.atualizarCompeticao(idAtual, atualizada);
            Armazenamento.salvar({ competicoes: compControl.vetCompeticoes });
            notificarDepoisDaNavegacao("comps.html", "Competição atualizada com sucesso.");
          }
        }
      }
    });
  } else {
    notificarDepoisDaNavegacao("comps.html", "Competição não encontrada.", "erro");
  }
}

iniciar().catch(tratarErroCarregamento);
