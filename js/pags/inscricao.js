/* Página Nova Inscrição — associa um ou vários atletas a uma competição.
   Fluxo da tela:
   1) A seção de atletas começa DESATIVADA; o usuário precisa escolher uma competição.
   2) Ao escolher a competição, mostramos apenas os atletas da modalidade dela.
   3) O usuário marca vários atletas (checkbox) e clica em "Realizar Inscrição" (em lote).
   A relação é gravada em localStorage na chave "inscricoes" como { competicaoId, atletaId }. */
import InscricaoView from "../views/inscricaoView.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { Armazenamento } from "../nucleo/armazenamento.js";
import { iniciarSite, notificar, notificarDepoisDaNavegacao, tratarErroCarregamento } from "../nucleo/site.js";
const view = new InscricaoView();
let atletaControl;
let compControl;
let inscricaoControl;
iniciarSite();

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
    const jaInscritos = new Set(
      inscricaoControl.atletasDaCompeticao(competicaoId, atletaControl).map((atleta) => atleta.id)
    );
    const inscritos = inscricaoControl.contarInscritos(competicaoId);
    const disponiveis = atletaControl.filtrarPorModalidade(competicao.modalidade)
      .filter((atleta) => !jaInscritos.has(atleta.id));
    const vagas = Math.max(0, competicao.maxParticipantes - inscritos);
    view.ativarSecao(true);
    view.mostrarAtletas(vagas > 0 ? disponiveis : []);
    view.mostrarVagas(inscritos, competicao.maxParticipantes);
    view.ativarBotao(vagas > 0 && disponiveis.length > 0);
    if (vagas === 0) view.mostrarMensagemAtletas("Esta competição atingiu o limite de participantes.");
  }
}
function realizarInscricao(evento) {
  evento.preventDefault();
  const competicaoId = Number(view.lerValor("#competicao"));
  const atletasSelecionados = view.lerAtletasSelecionados();
  if (!competicaoId) {
    notificar("Selecione uma competição.", { tipo: "erro" });
  } else if (atletasSelecionados.length === 0) {
    notificar("Selecione pelo menos um atleta para inscrever.", { tipo: "erro" });
  } else {
    const competicao = compControl.buscarCompeticao(competicaoId);
    const atletas = atletasSelecionados.map((id) => atletaControl.buscarAtleta(id)).filter(Boolean);
    const resultado = inscricaoControl.inscrever(competicao, atletas);
    if (resultado.novas === 0) {
      notificar("Não foi possível concluir: confira a modalidade e as vagas disponíveis.", { tipo: "erro" });
      mostrarAtletasDaCompeticao();
    } else {
      Armazenamento.salvar({ inscricoes: inscricaoControl.inscricoes });
      let mensagem = `${resultado.novas} atleta(s) inscrito(s) com sucesso.`;
      if (resultado.duplicadas) mensagem += ` ${resultado.duplicadas} inscrição(ões) duplicada(s) ignorada(s).`;
      if (resultado.incompativeis) mensagem += ` ${resultado.incompativeis} atleta(s) de modalidade incompatível ignorado(s).`;
      if (resultado.semVaga) mensagem += ` ${resultado.semVaga} atleta(s) não inscrito(s) por falta de vagas.`;
      notificarDepoisDaNavegacao("relatorio.html", mensagem);
    }
  }
}

async function iniciar() {
  const sistema = await carregarSistema("../data/dados.json");
  atletaControl = sistema.atletaControl;
  compControl = sistema.compControl;
  inscricaoControl = sistema.inscricaoControl;
  view.preencherCompeticoes(compControl.vetCompeticoes);
  mostrarEstadoVazio();
  view.ligar("#competicao", "change", mostrarAtletasDaCompeticao);
  view.ligar("#formInscricao", "submit", realizarInscricao);
}
iniciar().catch(tratarErroCarregamento);
