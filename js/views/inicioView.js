import { Visao } from "./Visao.js";
import { carregarSistema } from "../controllers/Sistema.js";

const visao = new Visao();

function iniciar() {
    const sistema = carregarSistema();
    visao.escrever("#quantidadeAtletas", sistema.atletaControl.atletas.length);
    visao.escrever("#quantidadeCompeticoes", sistema.compControl.competicoes.length);
}

iniciar();
