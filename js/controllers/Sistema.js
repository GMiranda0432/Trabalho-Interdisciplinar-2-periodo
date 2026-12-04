import { AtletaController } from "./AtletaController.js";
import { CompeticaoController } from "./CompeticaoController.js";
import { InscricaoController } from "./InscricaoController.js";

function carregarSistema() {
    return {
        atletaControl: new AtletaController(),
        compControl: new CompeticaoController(),
        inscricaoControl: new InscricaoController()
    };
}

export { carregarSistema };
