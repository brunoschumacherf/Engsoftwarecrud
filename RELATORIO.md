# Relatório — Testes e TDD
## Introdução
Testes automatizados verificam comportamentos e reduzem regressões. TDD orienta a implementação por testes escritos previamente, seguindo Red (falha esperada), Green (implementação mínima) e Refactor (melhoria estrutural sem alteração do comportamento).
## Ferramentas
React organiza a interface em componentes; Vite fornece servidor de desenvolvimento e build; Vitest executa testes; React Testing Library simula interações; JSDoc documenta o módulo CRUD; Git registra as alterações.
## Aplicação
O sistema cadastra, lista, edita e exclui clientes. A camada CRUD recebe um armazenamento injetável, permitindo testes isolados em memória. Na aplicação, localStorage persiste registros JSON sem banco de dados. Os testes foram versionados antes dos respectivos módulos. A separação entre interface e regras de negócio facilita refatoração.
## Verificação
Os cenários incluem lista vazia, criação, edição, exclusão, validação, persistência, ID inexistente e cadastro pela interface. Execute npm test para obter os resultados. A execução efetiva das etapas Red e Green e uma refatoração adicional ainda precisam ser verificadas.
## Conclusão
A arquitetura permite testar regras independentemente da interface. O armazenamento local atende ao escopo didático, sem sincronização entre dispositivos.
## Referências
Kent Beck. Test Driven Development: By Example. 2002.
https://react.dev/
https://vitest.dev/
https://testing-library.com/
https://jsdoc.app/