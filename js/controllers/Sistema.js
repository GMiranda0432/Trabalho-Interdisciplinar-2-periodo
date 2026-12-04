import { AtletaController } from "./AtletaController.js";
import { CompeticaoController } from "./CompeticaoController.js";
import { InscricaoController } from "./InscricaoController.js";

function carregarSistema() {
    const inscricaoControl = new InscricaoController();
    const atletaControl = new AtletaController(inscricaoControl);
    const compControl = new CompeticaoController(inscricaoControl);

    atletaControl.configurarRelatorios(compControl);
    compControl.configurarRelatorios(atletaControl);

    return {
        atletaControl: atletaControl,
        compControl: compControl,
        inscricaoControl: inscricaoControl
    };
}

export { carregarSistema };
