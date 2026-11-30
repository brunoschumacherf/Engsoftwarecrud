# CRUD de clientes — React e TDD
Aplicação acadêmica em React, Vite e localStorage, sem banco de dados.
## Execução
Node.js 22+: execute npm install e npm run dev. Abra o endereço indicado pelo Vite.
## Testes
npm test executa testes unitários e de interface com Vitest e React Testing Library.
## Documentação
npm run docs gera docs/index.html com a documentação JSDoc da camada CRUD. A interface está em src/App.jsx.
## TDD
Os testes do CRUD foram versionados antes da implementação. O teste de interface precede o componente React. A execução dos testes e a confirmação do ciclo Red/Green devem ser realizadas localmente. Consulte RELATORIO.md.
## Build
npm run build. Dados persistem apenas no navegador e origem utilizados. Use dados fictícios.