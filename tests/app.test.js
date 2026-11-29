import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  calcularIdade,
  dataCompleta,
  proximoId,
  validarAtleta,
  validarCompeticao,
} from "../js/nucleo/utils.js";
import { Armazenamento } from "../js/nucleo/armazenamento.js";
import { criarAtleta, carregarSistema } from "../js/nucleo/sistema.js";
import { criarCompeticao, hidratarCompeticao, modalidades } from "../js/nucleo/registroCompeticoes.js";
import { urlDaPagina } from "../js/nucleo/site.js";
import InscricaoController from "../js/controllers/inscricaoControl.js";
import AtletaController from "../js/controllers/atletaControl.js";
import CompeticaoController from "../js/controllers/compControl.js";

class LocalStorageFalso {
  #dados = new Map();
  getItem(chave) {
    return this.#dados.get(chave) ?? null;
  }
  setItem(chave, valor) {
    this.#dados.set(chave, String(valor));
  }
  removeItem(chave) {
    this.#dados.delete(chave);
  }
}

const hoje = new Date();
const isoHoje = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
const atletaValido = {
  nome: "Joana Silva",
  cpf: "123.456.789-00",
  nascimento: `${hoje.getFullYear() - 30}-01-01`,
  idade: 30,
  nacionalidade: "Brasileira",
  modalidade: "Maratona",
  email: "joana@example.com",
  peso: 62,
};

test("resolve páginas do menu e dos atalhos a partir da raiz do projeto", () => {
  assert.equal(urlDaPagina("index.html"), new URL("../index.html", import.meta.url).href);
  assert.equal(urlDaPagina("pags/atletas.html"), new URL("../pags/atletas.html", import.meta.url).href);
});

test("valida datas reais e calcula idade a partir do nascimento", () => {
  assert.equal(dataCompleta("2000-02-29"), true);
  assert.equal(dataCompleta("2001-02-29"), false);
  assert.equal(calcularIdade("2000-01-01") > 0, true);
});

test("mantém o próximo ID sequencial", () => {
  assert.equal(proximoId([{ id: 2 }, { id: "8" }, { id: 5 }]), 9);
  assert.equal(proximoId([]), 1);
});

test("valida atleta obrigatório, idade, CPF, email e peso", () => {
  assert.equal(validarAtleta(atletaValido), "");
  assert.match(validarAtleta({ ...atletaValido, cpf: "123" }), /CPF/);
  assert.match(validarAtleta({ ...atletaValido, email: "invalido" }), /e-mail/);
  assert.match(validarAtleta({ ...atletaValido, peso: 0 }), /peso/);
  const idade18 = `${hoje.getFullYear() - 18}-01-01`;
  assert.match(validarAtleta({ ...atletaValido, nascimento: idade18, idade: calcularIdade(idade18) }), /18/);
});

test("valida campos comuns e capacidade da competição", () => {
  const competenciaValida = {
    nome: "Corrida de teste",
    data: isoHoje,
    local: "Santa Teresa",
    horarioInicio: "08:00",
    horarioFim: "09:00",
    distancia: 5,
    maxParticipantes: 10,
    altimetria: 10,
    altimetriaInformada: true,
    pontosHidratacao: 0,
    tipo: "Maratona",
  };
  assert.equal(validarCompeticao(competenciaValida), "");
  assert.match(validarCompeticao({ ...competenciaValida, maxParticipantes: 0 }), /limite/);
  assert.match(validarCompeticao({ ...competenciaValida, horarioFim: "07:00" }), /horário final/);
  assert.match(validarCompeticao({ ...competenciaValida, data: "2026-02-30" }), /data válida/);
});

test("registro instancia as subclasses e hidrata formatos legados", () => {
  assert.deepEqual(modalidades.map((item) => item.tipo), ["Maratona", "TrailRunning"]);
  const maratona = criarCompeticao({
    id: 1, tipo: "Maratona", horarioInicio: "08:00", data: isoHoje,
    nome: "Maratona teste", local: "Centro", distancia: 42, altimetria: 0,
    maxParticipantes: 12, objetivo: "Urbano", pontosHidratacao: 4,
  });
  assert.equal(maratona.tipo, "Maratona");
  assert.equal(maratona.modalidade, "Maratona");
  assert.equal(maratona.toJSON().maxParticipantes, 12);
  const trail = hidratarCompeticao({
    id: 2, tipo: "TrailRunning", horario: "07:00 - 08:30", data: "15/03/2026",
    nome: "Trail", local: "Trilha", distancia: 10, checkPoint: "CP1",
  });
  assert.equal(trail.horarioInicio, "07:00");
  assert.equal(trail.horarioFim, "08:30");
  assert.equal(trail.maxParticipantes, 100);
});

test("migra atletas legados e persiste nascimento e nacionalidade", () => {
  const atleta = criarAtleta({ id: 1, idade: 30, cpf: "123.456.789-00", nome: "Ana", modalidade: "Maratona", peso: 60 });
  assert.equal(atleta.nacionalidade, "Brasileira");
  assert.equal(atleta.idade, 30);
  assert.equal(typeof atleta.toJSON().nascimento, "string");
});

test("impede CPF duplicado ao restaurar um atleta excluído", () => {
  const controller = new AtletaController();
  const excluido = criarAtleta({ ...atletaValido, id: 1 });
  controller.cadastrarAtleta(excluido);
  const removido = controller.removerAtleta(1);
  controller.cadastrarAtleta(criarAtleta({ ...atletaValido, id: 2 }));

  assert.equal(controller.cpfEmUso(excluido.cpf), true);
  assert.equal(controller.restaurarAtleta(removido), false);
  assert.deepEqual(controller.vetAtletas.map((atleta) => atleta.id), [2]);
});

test("impede restaurar uma competição quando o ID já foi reutilizado", () => {
  const controller = new CompeticaoController();
  const original = criarCompeticao({
    id: 1, tipo: "Maratona", data: isoHoje, nome: "Original", local: "Centro",
    distancia: 5, maxParticipantes: 10,
  });
  controller.cadastrarCompeticao(original);
  const removida = controller.removerCompeticao(1);
  controller.cadastrarCompeticao(criarCompeticao({
    id: 1, tipo: "TrailRunning", data: isoHoje, nome: "Nova", local: "Trilha",
    distancia: 10, maxParticipantes: 10,
  }));

  assert.equal(controller.restaurarCompeticao(removida), false);
  assert.equal(controller.buscarCompeticao(1).nome, "Nova");
});

test("controla inscrições únicas, modalidades compatíveis e limite de vagas", () => {
  const competicao = criarCompeticao({
    id: 7, tipo: "Maratona", data: isoHoje, nome: "Prova", local: "Centro",
    distancia: 5, altimetria: 0, maxParticipantes: 2,
  });
  const atleta1 = criarAtleta({ ...atletaValido, id: 1 });
  const atleta2 = criarAtleta({ ...atletaValido, id: 2, cpf: "222.222.222-22" });
  const atletaTrail = criarAtleta({ ...atletaValido, id: 3, cpf: "333.333.333-33", modalidade: "Trail Running" });
  const controller = new InscricaoController();
  const resultado = controller.inscrever(competicao, [atleta1]);
  assert.equal(resultado.novas, 1);
  const segunda = controller.inscrever(competicao, [atleta1, atleta2, atletaTrail]);
  assert.equal(segunda.novas, 1);
  assert.equal(segunda.duplicadas, 1);
  assert.equal(segunda.incompativeis, 1);
  assert.equal(segunda.total, 2);
  assert.equal(controller.inscrever(competicao, [atletaTrail]).novas, 0);
});

test("leitura do armazenamento tolera JSON corrompido", () => {
  globalThis.localStorage = new LocalStorageFalso();
  localStorage.setItem("atletas", "{");
  assert.equal(Armazenamento.ler(), null);
});

test("carrega o arquivo inicial e hidrata associação e classes", async () => {
  globalThis.localStorage = new LocalStorageFalso();
  const dados = JSON.parse(readFileSync(new URL("../data/dados.json", import.meta.url), "utf8"));
  globalThis.fetch = async () => ({ ok: true, json: async () => structuredClone(dados) });
  const sistema = await carregarSistema("../data/dados.json");
  assert.equal(sistema.atletaControl.vetAtletas.length, 4);
  assert.equal(sistema.compControl.vetCompeticoes.length, 4);
  assert.equal(sistema.inscricaoControl.inscricoes.length, 3);
  assert.equal(sistema.inscricaoControl.contarInscritos(1), 2);
});
