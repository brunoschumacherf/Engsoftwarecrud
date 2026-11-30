# EngSoftware CRUD — Cadastro de clientes

![React](https://img.shields.io/badge/React-19-087ea4) ![Vite](https://img.shields.io/badge/Vite-6-646cff) ![Vitest](https://img.shields.io/badge/Testes-Vitest-729b1b)

Projeto acadêmico de Engenharia de Software dedicado à aplicação de testes automatizados e desenvolvimento orientado a testes (TDD).

**Aplicação online:** [engcrud.vercel.app](https://engcrud.vercel.app)

**Documentação:** [Referência técnica](DOCUMENTACAO.md) · [Relatório acadêmico](RELATORIO.md)

## Funcionalidades

- Criar clientes com nome e e-mail.
- Consultar todos os clientes cadastrados.
- Editar registros existentes.
- Excluir registros mediante confirmação.
- Validar campos obrigatórios e formato de e-mail.
- Manter os dados após recarregar a página.

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| React 19 | Componentes e estado da interface |
| Vite 6 | Desenvolvimento e build |
| JavaScript ES Modules | Regras de negócio |
| LocalStorage | Persistência local |
| Vitest | Testes automatizados |
| React Testing Library | Interações com a interface |
| jsdom | Ambiente simulado de navegador |
| JSDoc | Documentação do código |

## Arquitetura

```mermaid
flowchart LR
 U[Usuário] --> A[App.jsx]
 A --> C[CRUD]
 C --> S[LocalStorage]
 T[Testes unitários] --> C
 I[Testes de interface] --> A
```

A interface delega as operações à classe CRUD, que recebe uma implementação de armazenamento. Em produção utiliza o LocalStorage; nos testes unitários utiliza um objeto em memória. Não há backend ou banco de dados.

## Estrutura

```text
src/
  App.jsx        # Interface e estado
  main.jsx       # Inicialização React
  crud.mjs       # Regras e persistência
  style.css      # Estilos
test/
  crud.test.mjs  # Testes unitários
  app.test.jsx   # Teste de interface
README.md
DOCUMENTACAO.md
RELATORIO.md
package.json
```

## Executar localmente

Requisitos: Node.js 22 ou superior e npm.

```bash
git clone https://github.com/brunoschumacherf/Engsoftwarecrud.git
cd Engsoftwarecrud
npm install
npm run dev
```

Acesse o endereço exibido pelo Vite.

## Metodologia TDD

O histórico Git registra testes antes dos respectivos módulos de implementação. A metodologia segue três etapas:

1. **Red:** escrever um teste que descreva um comportamento ainda não implementado.
2. **Green:** implementar o comportamento necessário para satisfazer o teste.
3. **Refactor:** melhorar a organização do código preservando o comportamento, com os testes como proteção contra regressões.

A separação da camada CRUD e da interface favorece esse processo.

## Testes automatizados

```bash
npm test
```

| Cenário | Resultado esperado |
| --- | --- |
| Lista inicial | Lista vazia |
| Cadastro | Registro inserido e consultável |
| Edição | Nome atualizado |
| Exclusão | Registro removido |
| Validação | Dados inválidos rejeitados |
| Persistência | Dados acessíveis em nova instância |
| ID inexistente | Exclusão rejeitada |
| Interface | Cliente exibido após envio do formulário |

## Documentação do código

```bash
npm run docs
```

Abra o arquivo gerado `docs/index.html`. A documentação descreve a classe CRUD, parâmetros e retornos. Consulte também a [referência técnica](DOCUMENTACAO.md) diretamente no GitHub.

**Por que não Swagger?** Swagger/OpenAPI documenta contratos de APIs HTTP. Esta aplicação executa suas operações diretamente no navegador e não possui endpoints REST. JSDoc é a alternativa apropriada para documentar sua API JavaScript interna.

## Build e publicação

```bash
npm run build
```

O Vite gera os arquivos estáticos em `dist/`, adequados à publicação na Vercel.

## Persistência e limitações

A chave `clientes-v1` armazena uma lista JSON no LocalStorage. Os registros permanecem no navegador e na origem utilizados, não são sincronizados e podem ser removidos ao limpar os dados do site. Utilize informações fictícias para demonstração.
