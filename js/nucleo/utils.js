/* Núcleo — Utilitários
   Funções puras de apoio usadas pelos models, views e páginas: validações,
   leitura/escrita de datas, cálculo de idade, máscara de CPF e ID sequencial.
   Este arquivo NÃO toca no DOM nem no localStorage. */

// Verifica se o texto está no formato AAAA-MM-DD e se é uma data real (ex.: 30/02 é falso).
export function dataCompleta(dataIso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dataIso ?? ""))) return false;
  const [ano, mes, dia] = dataIso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
}

// Calcula a idade em anos completos a partir da data de nascimento (AAAA-MM-DD).
export function calcularIdade(dataNascimento) {
  if (!dataCompleta(dataNascimento)) return 0;
  const [ano, mes, dia] = dataNascimento.split("-").map(Number);
  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  // Se ainda não fez aniversário neste ano, subtrai um ano.
  if (hoje.getMonth() < mes - 1 || (hoje.getMonth() === mes - 1 && hoje.getDate() < dia)) idade--;
  return idade;
}

// Data de nascimento aproximada (1º de janeiro) para registros antigos que só tinham a idade.
export function nascimentoAproximado(idade) {
  return `${new Date().getFullYear() - Number(idade)}-01-01`;
}

// Aceita apenas letras (com acentos) e espaços — usado para validar o nome.
export function somenteLetrasEEspacos(valor) {
  return /^[A-Za-zÀ-ÖØ-öø-ÿ ]+$/.test(String(valor ?? "").trim());
}

// Validação simples de e-mail: algo@algo.algo.
export function emailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor ?? "").trim());
}

// Formata os dígitos digitados como CPF (000.000.000-00), limitando a 11 números.
export function mascararCpf(valor) {
  const digitos = String(valor ?? "").replace(/\D/g, "").slice(0, 11);
  if (digitos.length > 9) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
  if (digitos.length > 6) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
  if (digitos.length > 3) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
  return digitos;
}

// Valida os dados de um atleta. Retorna "" quando está tudo certo ou a mensagem de erro.
export function validarAtleta(dados) {
  if (!dados.nome) return "Informe o nome do atleta.";
  if (!somenteLetrasEEspacos(dados.nome)) return "O nome deve conter apenas letras e espaços (sem números).";
  if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(dados.cpf)) return "Informe um CPF com 11 números no formato 000.000.000-00.";
  if (!dataCompleta(dados.nascimento)) return "Informe a data de nascimento completa (dia, mês e ano).";
  if (dados.idade <= 18 || dados.idade >= 100) return "O atleta deve ter mais de 18 e menos de 100 anos.";
  if (!dados.nacionalidade) return "Informe a nacionalidade do atleta.";
  if (!dados.modalidade) return "Selecione a modalidade.";
  if (!dados.email) return "Informe o e-mail.";
  if (!emailValido(dados.email)) return "Informe um e-mail válido (ex.: nome@dominio.com).";
  if (!Number.isFinite(dados.peso) || dados.peso <= 0) return "O peso deve ser um valor positivo.";
  return "";
}

// Valida os dados comuns de uma competição (os campos específicos ficam em cada subclasse).
export function validarCompeticao(dados) {
  if (!dados.nome) return "Informe o nome da competição.";
  if (!dataCompleta(dados.data)) return "Informe uma data válida para a competição.";
  if (!dados.local) return "Informe o local da competição.";
  if (dados.horarioFim && !dados.horarioInicio) return "Informe o horário inicial da competição.";
  if (dados.horarioFim && dados.horarioFim <= dados.horarioInicio) return "O horário final deve ser maior que o horário inicial.";
  if (!Number.isFinite(dados.distancia) || dados.distancia <= 0) return "A distância deve ser um valor positivo.";
  if (!Number.isInteger(dados.maxParticipantes) || dados.maxParticipantes <= 0) return "Informe um limite inteiro e positivo de participantes.";
  if (dados.altimetriaInformada && (!Number.isFinite(dados.altimetria) || dados.altimetria <= 0)) return "A altimetria deve ser um valor positivo.";
  if (dados.pontosHidratacao !== "" && dados.pontosHidratacao !== undefined && (!Number.isInteger(dados.pontosHidratacao) || dados.pontosHidratacao < 0)) return "Os pontos de hidratação devem ser um número inteiro não negativo.";
  if (!dados.tipo) return "Selecione o tipo de corrida.";
  return "";
}

// Converte AAAA-MM-DD em DD/MM/AAAA para exibir na tela.
export function paraDataBr(dataIso) {
  if (!dataIso || !dataIso.includes("-")) return dataIso ?? "";
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Converte DD/MM/AAAA em AAAA-MM-DD (formato aceito pelo input type="date").
export function paraDataIso(data) {
  if (!data) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(data)) return data;
  const [dia, mes, ano] = data.split("/");
  return `${ano}-${mes}-${dia}`;
}

// Gera o próximo ID a partir do maior ID já existente, mantendo a numeração sequencial.
export function proximoId(itens) {
  return itens.reduce((maior, item) => Math.max(maior, Number(item.id) || 0), 0) + 1;
}

// Migração: registros antigos guardavam apenas a idade; daqui derivamos uma data de nascimento.
export function dataLegada(idade) {
  return nascimentoAproximado(idade);
}
