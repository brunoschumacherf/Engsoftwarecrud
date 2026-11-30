# Relatório — Testes e TDD
## 1. Introdução
TDD orienta o desenvolvimento pela definição prévia de testes automatizados. Seu ciclo Red–Green–Refactor busca especificar comportamento, implementar e melhorar a estrutura sem regressões.
## 2. Ferramentas
React e Vite compõem o frontend; Node.js e Express implementam o backend; Vitest, React Testing Library e jsdom apoiam os testes; Git registra alterações; JSDoc e OpenAPI/Swagger documentam código e API.
## 3. Desenvolvimento
O sistema implementa CRUD de clientes, telefone, status, busca, filtros, indicadores e exportação CSV. A API processa criação, edição, exclusão, consulta, filtros, status, estatísticas e exportação sem estado. A persistência ocorre exclusivamente no LocalStorage, sem banco de dados.
## 4. Aplicação da metodologia
O histórico registra testes antes da implementação dos módulos correspondentes. A camada CRUD recebe armazenamento injetável, facilitando testes isolados. A validação do backend é uma função exportada, testável independentemente do HTTP. A interface utiliza mock de fetch para simular respostas.
## 5. Estratégia de testes
A suíte contém 74 cenários definidos: 20 originais e 54 adicionais, abrangendo integração HTTP, regras de negócio, interface e armazenamento. O catálogo CENARIOS_DE_TESTE.md descreve entradas e resultados esperados no formato BDD. Execute npm test para reproduzir.
## 6. Documentação
README descreve execução e arquitetura; DOCUMENTACAO.md detalha os módulos; npm run docs gera JSDoc; /swagger.html apresenta o contrato REST. Aplicação: https://engcrud.vercel.app.
## 7. Conclusão
A separação de responsabilidades facilita manutenção e testes. A arquitetura sem banco de dados atende ao escopo acadêmico, embora limite a sincronização entre dispositivos.
## Referências
BECK, Kent. Test Driven Development: By Example. 2002.
https://react.dev/
https://expressjs.com/
https://vitest.dev/
https://jsdoc.app/
https://swagger.io/