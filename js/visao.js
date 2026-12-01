/*
 * VIEW (camada de visão)
 * Cuida somente da interface: ler campos, escrever textos e montar tabelas/selects.
 * Não contém regras de negócio e não conhece os controllers.
 */

class Visao {

    elemento(seletor) {
        return document.querySelector(seletor);
    }

    valor(seletor) {
        const elemento = this.elemento(seletor);
        let resultado = "";
        if (elemento !== null) {
            resultado = elemento.value;
        }
        return resultado;
    }

    definirValor(seletor, valor) {
        const elemento = this.elemento(seletor);
        if (elemento !== null) {
            elemento.value = valor;
        }
    }

    escrever(seletor, texto) {
        const elemento = this.elemento(seletor);
        if (elemento !== null) {
            elemento.textContent = texto;
        }
    }

    adicionarClasse(seletor, classe) {
        const elemento = this.elemento(seletor);
        if (elemento !== null) {
            elemento.classList.add(classe);
        }
    }

    removerClasse(seletor, classe) {
        const elemento = this.elemento(seletor);
        if (elemento !== null) {
            elemento.classList.remove(classe);
        }
    }

    mostrar(seletor, visivel) {
        const elemento = this.elemento(seletor);
        if (elemento !== null) {
            if (visivel) {
                elemento.classList.remove("escondido");
            } else {
                elemento.classList.add("escondido");
            }
        }
    }

    limparElemento(elemento) {
        while (elemento.firstChild !== null) {
            elemento.removeChild(elemento.firstChild);
        }
    }

    limparTabela(seletor) {
        const corpo = this.elemento(seletor);
        if (corpo !== null) {
            this.limparElemento(corpo);
        }
    }

    adicionarLinha(seletor, valores) {
        const corpo = this.elemento(seletor);
        const linha = document.createElement("tr");
        for (let i = 0; i < valores.length; i++) {
            const celula = document.createElement("td");
            const valor = valores[i];
            if (valor instanceof Node) {
                celula.appendChild(valor);
            } else {
                celula.textContent = valor;
            }
            linha.appendChild(celula);
        }
        corpo.appendChild(linha);
    }

    /* Adiciona uma linha de aviso ocupando todas as colunas (tabela sem registros). */
    adicionarAviso(seletor, texto, colunas) {
        const corpo = this.elemento(seletor);
        const linha = document.createElement("tr");
        const celula = document.createElement("td");
        celula.colSpan = colunas;
        celula.className = "aviso";
        celula.textContent = texto;
        linha.appendChild(celula);
        corpo.appendChild(linha);
    }

    /* Cria um botão que executa a ação informada passando o id do registro. */
    criarBotao(rotulo, id, acao) {
        const botao = document.createElement("button");
        const icone = document.createElement("i");
        botao.type = "button";
        botao.setAttribute("aria-label", rotulo);
        botao.title = rotulo;
        if (rotulo === "Editar") {
            icone.className = "bi bi-pencil";
        } else {
            icone.className = "bi bi-trash";
        }
        icone.setAttribute("aria-hidden", "true");
        botao.appendChild(icone);
        botao.addEventListener("click", function () {
            acao(id);
        });
        return botao;
    }

    criarGrupoAcoes() {
        return document.createElement("div");
    }

    adicionarBotaoAoGrupo(grupo, rotulo, id, acao) {
        grupo.appendChild(this.criarBotao(rotulo, id, acao));
    }

    /* Preenche um select com as opções informadas ([{valor, texto}]). */
    preencherSelect(seletor, opcoes, textoNeutro, neutroIndisponivel) {
        const select = this.elemento(seletor);
        if (select !== null) {
            this.limparElemento(select);
            if (textoNeutro !== null) {
                const neutra = document.createElement("option");
                neutra.value = "";
                neutra.textContent = textoNeutro;
                if (neutroIndisponivel) {
                    neutra.disabled = true;
                    neutra.hidden = true;
                    neutra.selected = true;
                }
                select.appendChild(neutra);
            }
            for (let i = 0; i < opcoes.length; i++) {
                const opcao = document.createElement("option");
                opcao.value = opcoes[i].valor;
                opcao.textContent = opcoes[i].texto;
                select.appendChild(opcao);
            }
        }
    }
}

export { Visao };
