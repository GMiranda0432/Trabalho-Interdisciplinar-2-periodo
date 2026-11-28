/* Página Nova Competição — lê o formulário, valida, cria e persiste a competição */
import CompView from "../views/compView.js";
import { carregarSistema, Armazenamento, proximoId, criarCompeticao, validarCompeticao, tratarErroCarregamento } from "../script.js";
const view = new CompView();

// Carrega as competições, alterna os campos por tipo e conecta a validação e o cadastro.
async function iniciar() {
  const { compControl } = await carregarSistema("../data/dados.json");
  view.alternarCamposTipo();
  view.ligar("#tipo", "change", () => view.alternarCamposTipo());
  view.ligar("#formCompeticao", "submit", (e) => {
    e.preventDefault();
    const dados = view.lerCompeticao();
    const erro = validarCompeticao(dados);
    if (erro) {
      alert(erro);
    } else {
      const comp = criarCompeticao({ ...dados, id: proximoId(compControl.vetCompeticoes) });
      compControl.cadastrarCompeticao(comp);
      Armazenamento.salvar({ competicoes: compControl.vetCompeticoes });
      alert("Competição cadastrada com sucesso.");
      window.location.href = "comps.html";
    }
  });
}

iniciar().catch(tratarErroCarregamento);
