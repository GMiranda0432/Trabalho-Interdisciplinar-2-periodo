/* Página Nova Inscrição — associa um ou vários atletas a uma competição.
   Fluxo da tela:
   1) A seção de atletas começa DESATIVADA; o usuário precisa escolher uma competição.
   2) Ao escolher a competição, mostramos apenas os atletas da modalidade dela.
   3) O usuário marca vários atletas (checkbox) e clica em "Realizar Inscrição" (em lote).
   A relação é gravada em localStorage na chave "inscricoes" como { competicaoId, atletaId }. */
import InscricaoView from "../views/inscricaoView.js";
import { carregarSistema, Armazenamento, criarInscricao, tratarErroCarregamento } from "../script.js";
const view = new InscricaoView();
let atletaControl;   // controlador de atletas
let compControl;     // controlador de competições
let inscricoes = []; // pares { competicaoId, atletaId } já existentes
function mostrarEstadoVazio() {
  view.ativarSecao(false);
  view.mostrarMensagemAtletas("Selecione uma competição para ver os atletas disponíveis.");
  view.ativarBotao(false);
}
function mostrarAtletasDaCompeticao() {
  const competicaoId = Number(view.lerValor("#competicao"));
  const competicao = compControl.buscarCompeticao(competicaoId);

  if (!competicao) {
    mostrarEstadoVazio();
  } else {
    const modalidade = competicao.modalidade;
    const atletasFiltrados = atletaControl.filtrarPorModalidade(modalidade);
    view.ativarSecao(true);
    view.mostrarAtletas(atletasFiltrados);
    view.ativarBotao(true);
  }
}
function realizarInscricao(evento) {
  evento.preventDefault();
  const competicaoId = Number(view.lerValor("#competicao"));
  const atletasSelecionados = view.lerAtletasSelecionados();
  if (!competicaoId) {
    alert("Selecione uma competição.");
  } else if (atletasSelecionados.length === 0) {
    alert("Selecione pelo menos um atleta para inscrever.");
  } else {
    let novas = 0;
    let repetidas = 0;
    atletasSelecionados.forEach((atletaId) => {
      const duplicada = inscricoes.some(
        (i) => Number(i.competicaoId) === competicaoId && Number(i.atletaId) === atletaId
      );
      if (duplicada) {
        repetidas++;
      } else {
        inscricoes.push(criarInscricao(competicaoId, atletaId));
        novas++;
      }
    });
    Armazenamento.salvar({ inscricoes: inscricoes });
    let mensagem = `${novas} atleta(s) inscrito(s) com sucesso.`;
    if (repetidas > 0) {
      mensagem += ` ${repetidas} já estava(m) inscrito(s) e foi(ram) ignorado(s).`;
    }
    alert(mensagem);
    window.location.href = "relatorio.html";
  }
}

async function iniciar() {
  const sistema = await carregarSistema("../data/dados.json");
  atletaControl = sistema.atletaControl;
  compControl = sistema.compControl;
  inscricoes = sistema.dados.inscricoes ?? [];
  view.preencherCompeticoes(compControl.vetCompeticoes);
  mostrarEstadoVazio();
  view.ligar("#competicao", "change", mostrarAtletasDaCompeticao);
  view.ligar("#formInscricao", "submit", realizarInscricao);
}
iniciar().catch(tratarErroCarregamento);
