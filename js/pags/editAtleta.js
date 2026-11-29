/* Página Editar Atleta — carrega o atleta da URL, valida, atualiza e persiste */
import AtletaView from "../views/atletaView.js";
import { carregarSistema, criarAtleta } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { validarAtleta } from "../nucleo/utils.js";
import { iniciarSite, notificar, notificarDepoisDaNavegacao, tratarErroCarregamento } from "../nucleo/site.js";
const view = new AtletaView();
iniciarSite();

// Carrega o atleta indicado na URL e impede salvar um CPF que pertença a outra pessoa.
async function iniciar() {
  const { atletaControl } = await carregarSistema("../data/dados.json");
  const id = view.lerIdDaUrl();
  const atleta = atletaControl.buscarAtleta(id);
  if (atleta) {
    view.preencherModalidades("#atletaModalidade", "Selecione a modalidade");
    view.preencherAtleta(atleta);
    view.aplicarMascaraCpf();
    view.ligar("#formAtleta", "submit", (e) => {
      e.preventDefault();
      const dados = view.lerAtleta();
      const erro = validarAtleta(dados);
      if (erro) {
        notificar(erro, { tipo: "erro" });
      } else {
        const idAtual = view.lerIdAtleta();
        if (atletaControl.cpfEmUso(dados.cpf, idAtual)) {
          notificar("Já existe um atleta cadastrado com este CPF.", { tipo: "erro" });
        } else {
          atletaControl.atualizarAtleta(idAtual, criarAtleta({ ...dados, id: idAtual }));
          Armazenamento.salvar({ atletas: atletaControl.vetAtletas });
          notificarDepoisDaNavegacao("atletas.html", "Atleta atualizado com sucesso.");
        }
      }
    });
  } else {
    notificarDepoisDaNavegacao("atletas.html", "Atleta não encontrado.", "erro");
  }
}

iniciar().catch(tratarErroCarregamento);
