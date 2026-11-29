/* Página Nova Competição — lê o formulário, valida, cria e persiste a competição */
import CompView from "../views/compView.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { criarCompeticao } from "../nucleo/registroCompeticoes.js";
import { proximoId, validarCompeticao } from "../nucleo/utils.js";
import { iniciarSite, notificar, notificarDepoisDaNavegacao, tratarErroCarregamento } from "../nucleo/site.js";
const view = new CompView();
iniciarSite();

// Carrega as competições, alterna os campos por tipo e conecta a validação e o cadastro.
async function iniciar() {
  const { compControl } = await carregarSistema("../data/dados.json");
  view.prepararTipos();
  view.alternarCamposTipo();
  view.ligar("#tipo", "change", () => view.alternarCamposTipo());
  view.ligar("#formCompeticao", "submit", (e) => {
    e.preventDefault();
    const dados = view.lerCompeticao();
    const erro = validarCompeticao(dados);
    if (erro) {
      notificar(erro, { tipo: "erro" });
    } else {
      const comp = criarCompeticao({ ...dados, id: proximoId(compControl.vetCompeticoes) });
      compControl.cadastrarCompeticao(comp);
      Armazenamento.salvar({ competicoes: compControl.vetCompeticoes });
      notificarDepoisDaNavegacao("comps.html", "Competição cadastrada com sucesso.");
    }
  });
}

iniciar().catch(tratarErroCarregamento);
