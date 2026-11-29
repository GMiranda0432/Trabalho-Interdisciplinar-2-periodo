/* Núcleo — Armazenamento
   Centraliza a persistência no localStorage (chaves atletas, competicoes e inscricoes).
   Na primeira execução (ou se os dados locais estiverem corrompidos), carrega os
   dados iniciais de data/dados.json e passa a persistir localmente. */

const CHAVES = ["atletas", "competicoes", "inscricoes"];

export const Armazenamento = {
  // Salva cada coleção informada na sua chave do localStorage.
  salvar(dados) {
    CHAVES.forEach((chave) => {
      if (dados[chave] !== undefined) {
        localStorage.setItem(chave, JSON.stringify(dados[chave]));
      }
    });
  },

  // Lê os dados salvos; devolve null se não houver nada ou se o conteúdo estiver inválido.
  ler() {
    try {
      const atletas = localStorage.getItem("atletas");
      if (atletas === null) return null;

      const dados = {
        atletas: JSON.parse(atletas),
        competicoes: JSON.parse(localStorage.getItem("competicoes") ?? "[]"),
        inscricoes: JSON.parse(localStorage.getItem("inscricoes") ?? "[]"),
      };
      // Só aceita se todas as chaves forem listas; caso contrário, descarta o que foi salvo.
      if (CHAVES.some((chave) => !Array.isArray(dados[chave]))) return null;
      return dados;
    } catch (erro) {
      console.warn("Dados locais inválidos; os dados iniciais serão carregados.", erro);
      return null;
    }
  },

  // Usa o que já está salvo; se não houver, busca o JSON inicial e grava no localStorage.
  async carregar(caminhoJson) {
    const salvo = this.ler();
    if (salvo) return salvo;

    const resposta = await fetch(caminhoJson);
    if (!resposta.ok) throw new Error(`Falha ao carregar ${caminhoJson}: HTTP ${resposta.status}.`);
    const dados = await resposta.json();
    dados.inscricoes ??= [];
    this.salvar(dados);
    return dados;
  },
};
