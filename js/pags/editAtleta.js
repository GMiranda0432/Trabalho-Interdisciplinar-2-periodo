/* Página Editar Atleta — carrega o atleta da URL, valida, atualiza e persiste */
import AtletaView from "../views/atletaView.js";
import { carregarSistema, Armazenamento, criarAtleta, validarAtleta, tratarErroCarregamento } from "../script.js";
const view = new AtletaView();

// Carrega o atleta indicado na URL e impede salvar um CPF que pertença a outra pessoa.
async function iniciar() {
  const { atletaControl } = await carregarSistema("../data/dados.json");
  const id = view.lerIdDaUrl();
  const atleta = atletaControl.buscarAtleta(id);
  if (atleta) {
    view.preencherAtleta(atleta);
    view.aplicarMascaraCpf();
    view.ligar("#formAtleta", "submit", (e) => {
      e.preventDefault();
      const dados = view.lerAtleta();
      const erro = validarAtleta(dados);
      if (erro) {
        alert(erro);
      } else {
        const idAtual = view.lerIdAtleta();
        if (atletaControl.cpfEmUso(dados.cpf, idAtual)) {
          alert("Já existe um atleta cadastrado com este CPF.");
        } else {
          atletaControl.atualizarAtleta(idAtual, criarAtleta({ ...dados, id: idAtual }));
          Armazenamento.salvar({ atletas: atletaControl.vetAtletas });
          alert("Atleta atualizado com sucesso.");
          window.location.href = "atletas.html";
        }
      }
    });
  } else {
    alert("Atleta não encontrado.");
    window.location.href = "atletas.html";
  }
}

iniciar().catch(tratarErroCarregamento);
