/* Página Novo Atleta — lê o formulário, valida, cadastra e persiste o atleta */
import AtletaView from "../views/atletaView.js";
import { carregarSistema, criarAtleta } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { proximoId, validarAtleta } from "../nucleo/utils.js";
import { iniciarSite, notificar, notificarDepoisDaNavegacao, tratarErroCarregamento } from "../nucleo/site.js";
const view = new AtletaView();
iniciarSite();

// Carrega os atletas, aplica a máscara de CPF e valida a unicidade antes de persistir o cadastro.
async function iniciar() {
  const { atletaControl } = await carregarSistema("../data/dados.json");
  view.preencherModalidades("#atletaModalidade", "Selecione a modalidade");
  view.aplicarMascaraCpf();
  view.ligar("#formAtleta", "submit", (e) => {
    e.preventDefault();
    const dados = view.lerAtleta();
    const erro = validarAtleta(dados);
    if (erro) {
      notificar(erro, { tipo: "erro" });
    } else if (atletaControl.cpfEmUso(dados.cpf)) {
      notificar("Já existe um atleta cadastrado com este CPF.", { tipo: "erro" });
    } else {
      const atleta = criarAtleta({ ...dados, id: proximoId(atletaControl.vetAtletas) });
      atletaControl.cadastrarAtleta(atleta);
      Armazenamento.salvar({ atletas: atletaControl.vetAtletas });
      notificarDepoisDaNavegacao("atletas.html", "Atleta cadastrado com sucesso.");
    }
  });
}

iniciar().catch(tratarErroCarregamento);
