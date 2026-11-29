/* Página Relatórios — participantes por competição e relatório geral (abas) */
import CompView from "../views/compView.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { iniciarSite, tratarErroCarregamento } from "../nucleo/site.js";
const view = new CompView();
let atletaControl;
let compControl;
let inscricaoControl;
iniciarSite();

function mostrarParticipantes() {
  const id = Number(view.lerValor("#relCompeticao"));
  const comp = compControl.buscarCompeticao(id);
  const participantes = inscricaoControl.atletasDaCompeticao(id, atletaControl);
  view.mostrarParticipantes(participantes);
  view.mostrarResumoCompeticao(comp, inscricaoControl.contarInscritos(id));
}

function mostrarCompeticoesDoAtleta() {
  const id = Number(view.lerValor("#relAtleta"));
  view.mostrarCompeticoesDoAtleta(inscricaoControl.competicoesDoAtleta(id, compControl));
}

function mostrarGeral() {
  const itens = compControl.vetCompeticoes.map((c) => {
    const inscritos = inscricaoControl.contarInscritos(c.id);
    return {
      id: c.id,
      nome: c.nome,
      modalidade: c.modalidade,
      inscritos,
      vagas: `${Math.max(0, c.maxParticipantes - inscritos)} de ${c.maxParticipantes}`,
    };
  });
  view.mostrarRelatorioGeral(itens, {
    competicoes: compControl.vetCompeticoes.length,
    atletas: atletaControl.vetAtletas.length,
    inscricoes: inscricaoControl.inscricoes.length,
  });
}

function trocarAba(aba) {
  ["Competicao", "Atleta", "Geral"].forEach((nome) => {
    view.alternarClasse(`#aba${nome}`, "ativa", nome === aba);
    view.alternarClasse(`#painel${nome}`, "oculto", nome !== aba);
  });
  if (aba === "Geral") mostrarGeral();
  if (aba === "Atleta") mostrarCompeticoesDoAtleta();
}

async function iniciar() {
  const sistema = await carregarSistema("../data/dados.json");
  atletaControl = sistema.atletaControl;
  compControl = sistema.compControl;
  inscricaoControl = sistema.inscricaoControl;
  view.preencherSelectDeObjetos("#relCompeticao", compControl.vetCompeticoes, "Selecione a competição");
  view.preencherSelectDeObjetos("#relAtleta", atletaControl.vetAtletas, "Selecione o atleta");
  view.ligar("#relCompeticao", "change", mostrarParticipantes);
  view.ligar("#relAtleta", "change", mostrarCompeticoesDoAtleta);
  view.ligar("#abaCompeticao", "click", () => trocarAba("Competicao"));
  view.ligar("#abaAtleta", "click", () => trocarAba("Atleta"));
  view.ligar("#abaGeral", "click", () => trocarAba("Geral"));
  mostrarParticipantes();
}
iniciar().catch(tratarErroCarregamento);
