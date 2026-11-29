/* Página Visão Geral — mostra os totais de atletas e competições na tela inicial. */
import { View } from "../views/view.js";
import { carregarSistema } from "../nucleo/sistema.js";
import { iniciarSite, notificar } from "../nucleo/site.js";

iniciarSite();
const view = new View();

try {
  const { atletaControl, compControl } = await carregarSistema("../data/dados.json");
  view.escrever("#quantidadeAtletas", atletaControl.vetAtletas.length);
  view.escrever("#quantidadeCompeticoes", compControl.vetCompeticoes.length);
} catch (erro) {
  console.error("Falha ao carregar os dados:", erro);
  view.escrever("#quantidadeAtletas", "—");
  view.escrever("#quantidadeCompeticoes", "—");
  notificar("Não foi possível carregar os dados. Confira se o servidor está ativo.", { tipo: "erro" });
}
