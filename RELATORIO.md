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
## 6. Documentação e orientações de acesso

A documentação foi organizada em arquivos Markdown complementares, disponíveis diretamente no GitHub. Os links abaixo permitem consultar cada etapa do trabalho sem duplicar o conteúdo técnico neste relatório.

| Documento | Conteúdo e orientação |
| --- | --- |
| [README.md](./README.md) | Ponto de partida: apresenta o projeto, arquitetura, tecnologias, endpoints e comandos para instalação, execução e testes. |
| [DOCUMENTACAO.md](./DOCUMENTACAO.md) | Referência técnica: explica os módulos, modelo de dados, persistência local, métodos e contratos da API. |
| [CENARIOS_DE_TESTE.md](./CENARIOS_DE_TESTE.md) | Catálogo dos 74 cenários de teste, com pré-condições, ações, resultados esperados, metodologia BDD e matriz de rastreabilidade. |
| [Código-fonte dos testes](./test/) | Implementações automatizadas dos cenários, organizadas por responsabilidade. |
| [Código-fonte do frontend](./src/) | Componentes React e camada de persistência local. |
| [Código-fonte do backend](./api/) | Implementação da API Express e regras de processamento. |

### 6.1. Roteiro de avaliação

1. Acesse o [README principal](./README.md) para compreender a arquitetura e seguir as instruções de execução.
2. Consulte a [documentação técnica](./DOCUMENTACAO.md) para compreender a implementação.
3. Leia o [catálogo de cenários](./CENARIOS_DE_TESTE.md) e compare os resultados esperados com os testes disponíveis na pasta [test](./test/).
4. Execute `npm test` conforme as instruções do README para obter o relatório do Vitest.
5. Execute `npm run docs` e abra `docs/index.html` para consultar a documentação JSDoc gerada.
6. Acesse o [Swagger UI](https://engcrud.vercel.app/swagger.html) para consultar e experimentar os contratos HTTP com dados fictícios.
7. Acesse a [aplicação publicada](https://engcrud.vercel.app) para demonstrar as funcionalidades.

Repositório completo: [EngSoftware CRUD](https://github.com/brunoschumacherf/Engsoftwarecrud).

## 7. Conclusão
A separação de responsabilidades facilita manutenção e testes. A arquitetura sem banco de dados atende ao escopo acadêmico, embora limite a sincronização entre dispositivos.
## Referências
BECK, Kent. Test Driven Development: By Example. 2002.
https://react.dev/
https://expressjs.com/
https://vitest.dev/
https://jsdoc.app/
https://swagger.io/