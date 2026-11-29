# Sistema de Gestão de Competições de Corrida

Projeto interdisciplinar para organizar atletas, competições de corrida, inscrições e relatórios. A aplicação é feita com HTML, CSS e JavaScript, sem backend: os dados ficam no navegador em que o sistema é utilizado.

## Protótipo do sistema

O protótipo de alta fidelidade foi desenvolvido no Figma, contemplando 16 telas, fluxos de navegação e interações, com aplicação das heurísticas de Nielsen e dos princípios de UX Design.

- [Acessar protótipo no Figma](https://www.figma.com/design/zmKRHAg6p7rWNvvoY2swTq/Projeto-Interdisciplinar?node-id=64-3&p=f&t=byqXr2B58A2XWZkl-0)

## Executar o sistema

O JavaScript usa módulos ES e carrega os dados iniciais com `fetch`. Por isso, abra o projeto por um servidor HTTP local, não diretamente pelo arquivo `index.html`.

No Visual Studio Code:

1. Abra a pasta do projeto.
2. Inicie um servidor local, por exemplo, com a extensão **Live Server**.
3. Abra o [`index.html`](./index.html) pelo servidor.

## Executar os testes

Com o Node.js instalado, execute na pasta do projeto:

```bash
npm test
```

Os testes usam o módulo nativo `node:test` e não exigem dependências externas.

## Funcionalidades

- **Visão geral:** apresenta os totais de atletas e competições e atalhos para as telas principais.
- **Atletas:** cadastro com CPF único, nacionalidade e modalidade; listagem, edição, exclusão, pesquisa por ID e filtro por modalidade.
- **Competições:** cadastro com limite de participantes, listagem, edição, exclusão, pesquisa por ID e filtro por modalidade. Maratonas e Trail Running apresentam campos específicos.
- **Inscrições:** associação entre atletas e competições; a tela filtra atletas por modalidade e considera vagas restantes. Inscrições duplicadas, incompatíveis ou acima do limite são impedidas ou informadas.
- **Relatórios:** consulta participantes e resumo por competição, consulta competições de um atleta e comparação geral das competições.
- **Ajuda e atalhos:** a central de ajuda informa os atalhos de navegação. Use `Alt+1` a `Alt+4` para abrir as telas principais, `Ctrl+/` para abrir a ajuda e `Esc` para fechá-la.
- **Notificações:** cadastro, edição e inscrição exibem confirmação. Exclusões de atletas e competições podem ser desfeitas pela notificação durante até sete segundos; a ação não é oferecida após um cadastro.

## Organização do código

O projeto segue uma organização inspirada no padrão MVC:

- [`js/models/`](./js/models/): classes de domínio, como `Atleta`, `Competicao`, `Maratona` e `TrailRunning`.
- [`js/controllers/`](./js/controllers/): operações sobre atletas, competições e inscrições, incluindo cadastro, consulta, atualização, remoção e filtros.
- [`js/views/`](./js/views/): leitura de formulários e atualização dos elementos da página.
- [`js/pags/`](./js/pags/): scripts que conectam a View, os Controllers e os eventos de cada tela.
- [`js/nucleo/`](./js/nucleo/): módulos compartilhados por todas as telas — validações e formatação (`utils.js`), persistência no `localStorage` (`armazenamento.js`), montagem do sistema (`sistema.js`), registro das modalidades (`registroCompeticoes.js`) e recursos do site, como menu, ajuda e notificações (`site.js`).
- [`pags/`](./pags/): páginas HTML secundárias.
- [`css/style.css`](./css/style.css): estilos compartilhados.
- [`data/dados.json`](./data/dados.json): dados de exemplo carregados na primeira execução.
- [`tests/`](./tests/): testes automatizados das regras de domínio, validação, persistência e inscrições.
- [`docs/diagramaCorridas.png`](./docs/diagramaCorridas.png): diagrama de classes do projeto.

Os campos dos models são privados e acessados por getters e setters. `Maratona` e `TrailRunning` herdam os dados comuns de `Competicao` e acrescentam seus próprios dados.

### Adicionar uma modalidade

As modalidades são declaradas em `js/nucleo/registroCompeticoes.js`, com seu identificador, rótulo e classe. Para incluir uma nova modalidade, crie uma classe que estenda `Competicao` em `js/models/`, registre-a nesse arquivo e adicione seus campos específicos ao formulário e à View de competição. O cadastro, a hidratação dos dados e os filtros usam esse registro em vez de depender do nome interno da classe.

## Dados e persistência

Na primeira execução, o sistema carrega [`data/dados.json`](./data/dados.json) e grava os dados no `localStorage`. Depois disso, as páginas leem e atualizam os dados salvos no navegador.

O armazenamento é local ao navegador e à origem do servidor usado. Assim, os dados não são compartilhados entre dispositivos ou entre endereços diferentes.

Para voltar aos dados iniciais, limpe no armazenamento local do navegador as chaves `atletas`, `competicoes` e `inscricoes`. Na próxima execução, o sistema carregará novamente o JSON de exemplo.

## Tecnologias

- HTML
- CSS
- JavaScript com módulos ES
- `localStorage` e `fetch` para persistência e carga inicial dos dados

Os identificadores continuam incrementais: cada novo atleta ou competição recebe um valor maior que o maior ID existente. Os dados antigos de atleta e competição são adaptados durante a leitura quando não incluem campos adicionados posteriormente.
