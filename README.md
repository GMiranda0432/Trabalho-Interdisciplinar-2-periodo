LINK pós-apresentação: google excel

https://docs.google.com/spreadsheets/d/12SRJhGL3_7rnNCUbKOt0ssJdNX6RMrZtdo8ybinZJO0/edit?usp=sharing

# Pangeia

Sistema simples para gestão de atletas, competições e inscrições em corridas.

Este projeto foi desenvolvido como um trabalho interdisciplinar em grupo.

## Integrantes e tarefas

| Integrante | Principal atividade |
|---|---|
| Gabriel de Miranda | Desenvolvimento do código |
| Brian | Desenvolvimento do código |
| Júlio | Protótipo no Figma |
| João | Diagrama de classes |

## O que o sistema tem

O sistema possui uma barra lateral para navegar entre as páginas:

- **Visão Geral:** mostra a quantidade de atletas e competições cadastradas, além de atalhos para as principais ações.
- **Atletas:** permite cadastrar, editar, excluir e filtrar atletas por modalidade.
- **Competições:** permite cadastrar, editar, excluir e filtrar competições de Maratona ou Trail Running.
- **Inscrições:** permite inscrever atletas em competições compatíveis e consultar as inscrições realizadas.
- **Relatórios:** mostra dados por competição, por atleta e um resumo geral do sistema.
- **Ajuda:** apresenta os atalhos de teclado e respostas rápidas sobre o uso do sistema.

## Como funciona

Os dados são exibidos em tabelas e formulários. Na primeira utilização, o sistema carrega dados de exemplo. Depois, as informações são guardadas no `localStorage` do navegador.

As inscrições seguem algumas regras:

- A modalidade do atleta deve ser igual à modalidade da competição.
- Um atleta não pode se inscrever duas vezes na mesma competição.
- A competição não pode ultrapassar o limite máximo de participantes.
- Não é possível excluir um atleta ou uma competição que possua inscrições.

## Tecnologias

- HTML
- CSS
- JavaScript
- Bootstrap
- Local Storage

## Como executar

Como o projeto utiliza módulos JavaScript e importa um arquivo JSON, abra-o por meio de um servidor local, como o Live Server do VS Code.

1. Abra a pasta do projeto no VS Code.
2. Execute o arquivo `index.html` com o Live Server.
3. Acesse o endereço exibido pelo servidor.


LINK pós-apresentação: google excel

https://docs.google.com/spreadsheets/d/12SRJhGL3_7rnNCUbKOt0ssJdNX6RMrZtdo8ybinZJO0/edit?usp=sharing