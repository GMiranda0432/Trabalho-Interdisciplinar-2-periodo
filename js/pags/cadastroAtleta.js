/* Página Novo Atleta — lê o formulário, valida, cadastra e persiste o atleta */
import AtletaView from "../views/atletaView.js";
import { carregarSistema, Armazenamento, proximoId, criarAtleta, validarAtleta, tratarErroCarregamento } from "../script.js";
const view = new AtletaView();

// Carrega os atletas, aplica a máscara de CPF e valida a unicidade antes de persistir o cadastro.
async function iniciar() {
  const { atletaControl } = await carregarSistema("../data/dados.json");
  view.aplicarMascaraCpf();
  view.ligar("#formAtleta", "submit", (e) => {
    e.preventDefault();
    const dados = view.lerAtleta();
    const erro = validarAtleta(dados);
    if (erro) {
      alert(erro);
    } else if (atletaControl.cpfEmUso(dados.cpf)) {
      alert("Já existe um atleta cadastrado com este CPF.");
    } else {
      const atleta = criarAtleta({ ...dados, id: proximoId(atletaControl.vetAtletas) });
      atletaControl.cadastrarAtleta(atleta);
      Armazenamento.salvar({ atletas: atletaControl.vetAtletas });
      alert("Atleta cadastrado com sucesso.");
      window.location.href = "atletas.html";
    }
  });
}

iniciar().catch(tratarErroCarregamento);
