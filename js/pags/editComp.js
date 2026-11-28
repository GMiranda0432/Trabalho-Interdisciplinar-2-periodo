/* Página Edição de Competições — carrega a competição da URL, valida, atualiza e persiste */
import CompView from "../views/compView.js";
import { carregarSistema, Armazenamento, criarCompeticao, validarCompeticao, tratarErroCarregamento } from "../script.js";
const view = new CompView();

// Carrega a competição indicada na URL e conecta a validação e persistência da edição.
async function iniciar() {
  const { compControl } = await carregarSistema("../data/dados.json");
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
        alert(erro);
      } else {
        const idAtual = view.lerIdCompeticao();
        compControl.atualizarCompeticao(idAtual, criarCompeticao({ ...dados, id: idAtual }));
        Armazenamento.salvar({ competicoes: compControl.vetCompeticoes });
        alert("Competição atualizada com sucesso.");
        window.location.href = "comps.html";
      }
    });
  } else {
    alert("Competição não encontrada.");
    window.location.href = "comps.html";
  }
}

iniciar().catch(tratarErroCarregamento);
