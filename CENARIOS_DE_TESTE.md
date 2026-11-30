# Catálogo de cenários de teste

## Objetivo
Validar regras de negócio, persistência, interface React e contratos HTTP da API Express. Todos os dados são fictícios. Os testes HTTP iniciam um servidor em porta efêmera; os testes de interface simulam fetch e usam jsdom. Não há banco de dados.

## Execução
```bash
npm install
npm test
npx vitest run test/http.test.mjs
npx vitest run test/edge-cases.test.mjs
npx vitest run test/ui-scenarios.test.jsx
npx vitest run test/storage.test.mjs
```

## Cenários BDD — integração HTTP

| ID | Dado | Quando | Então |
| --- | --- | --- | --- |
| HTTP-01 | Serviço iniciado | GET /api/health | HTTP 200; serviço disponível |
| HTTP-02 | Serviço iniciado | GET /api/clientes | HTTP 200; informações do serviço |
| HTTP-03 | dados | POST /api/clientes | HTTP 200; validação válida |
| HTTP-04 | {nome:'',email:'x'} | POST /api/clientes | HTTP 400; validação inválida |
| HTTP-05 | {clientes:[],dados} | POST /api/clientes/criar | HTTP 201; criação |
| HTTP-06 | {clientes,busca:'ANA'} | POST /api/clientes/listar | HTTP 200; busca sem distinção de maiúsculas |
| HTTP-07 | {clientes,id:'1'} | POST /api/clientes/consultar | HTTP 200; consulta por ID |
| HTTP-08 | {clientes,id:'1',dados:{...dados,nome:'Bia'}} | PUT /api/clientes/editar | HTTP 200; edição |
| HTTP-09 | {clientes,id:'1'} | DELETE /api/clientes/excluir | HTTP 200; exclusão |
| HTTP-10 | {clientes,id:'1',status:'inativo'} | PATCH /api/clientes/status | HTTP 200; alteração de status |
| HTTP-11 | {clientes} | POST /api/clientes/estatisticas | HTTP 200; indicadores |
| HTTP-12 | {clientes} | POST /api/clientes/exportar | HTTP 200; CSV |
| HTTP-13 | {clientes,id:'x'} | POST /api/clientes/consultar | HTTP 404; ID inexistente |
| HTTP-14 | {clientes:null} | POST /api/clientes/listar | HTTP 400; lista inválida |
| HTTP-15 | {clientes,id:'1',status:'x'} | PATCH /api/clientes/status | HTTP 400; status inválido |
| HTTP-16 | {clientes,id:'x',dados} | PUT /api/clientes/editar | HTTP 404; edição inexistente |
| HTTP-17 | {clientes,id:'x'} | DELETE /api/clientes/excluir | HTTP 404; exclusão inexistente |
| HTTP-18 | {clientes:[],dados:{nome:'',email:'x'}} | POST /api/clientes/criar | HTTP 400; criação inválida |
| HTTP-19 | Lista vazia | Criar e consultar com nova lista vazia | Nenhum estado retido |
| HTTP-20 | Serviço iniciado | GET /api/health | Cache-Control: no-store |

## Cenários BDD — regras de negócio

| ID | Dado | Quando | Então |
| --- | --- | --- | --- |
| UNIT-01 | Campos com espaços | Validar | Campos normalizados e status ativo |
| UNIT-02 | Nome ausente | Validar | Erro |
| UNIT-03 | E-mail ausente | Validar | Erro |
| UNIT-04 | Nome em branco | Validar | Erro |
| UNIT-05 | E-mail malformado | Validar | Erro |
| UNIT-06 | Clientes ativos e inativos | Filtrar inativos | Somente Bia |
| UNIT-07 | Telefone 123 | Buscar 123 | Somente Ana |
| UNIT-08 | E-mail de Bia | Buscar bia@ | Somente Bia |
| UNIT-09 | Ana ativa | Buscar Ana e filtrar inativos | Lista vazia |
| UNIT-10 | Lista vazia | Calcular indicadores | Todos zero |
| UNIT-11 | Dois clientes com status distintos | Calcular indicadores | Total 2, ativo 1, inativo 1 |
| UNIT-12 | Lista original | Editar | Entrada original intacta |
| UNIT-13 | Dois cadastros | Gerar IDs | IDs distintos |
| UNIT-14 | Registro sem ID | Listar | Erro |
| UNIT-15 | Nome com aspas | Exportar CSV | Aspas duplicadas |
| UNIT-16 | Nome iniciado por = | Exportar CSV | Apóstrofo de proteção |
| UNIT-17 | Dois clientes | Excluir Ana | Bia preservada |
| UNIT-18 | Operação desconhecida | Processar | Erro |

## Cenários BDD — interface

| ID | Dado | Quando | Então |
| --- | --- | --- | --- |
| UI-01 | Armazenamento vazio | Abrir tela | Mensagem de lista vazia |
| UI-02 | Dois status distintos | Filtrar inativos | Somente Bia |
| UI-03 | Ana cadastrada | Editar | Formulário preenchido |
| UI-04 | Edição em andamento | Cancelar | Formulário limpo |
| UI-05 | Ana cadastrada | Editar e salvar | PUT e dados persistidos |
| UI-06 | Ana cadastrada | Cancelar exclusão | Nenhuma chamada HTTP |
| UI-07 | Ana cadastrada | Confirmar exclusão | DELETE e lista vazia |
| UI-08 | API rejeita edição | Salvar | Erro exibido e dados preservados |
| UI-09 | Falha de rede | Salvar | Erro exibido e botão reabilitado |
| UI-10 | Cliente persistido | Remontar aplicação | Cliente exibido |

## Cenários BDD — armazenamento

| ID | Dado | Quando | Então |
| --- | --- | --- | --- |
| LOCAL-01 | Cadastro sem status | Criar | Ativo |
| LOCAL-02 | Telefone com espaços | Criar | Telefone normalizado |
| LOCAL-03 | Status inválido | Criar | Erro |
| LOCAL-04 | ID inexistente | Editar | Erro |
| LOCAL-05 | Cliente válido | Editar com e-mail inválido | Registro preservado |
| LOCAL-06 | Armazenamento sem espaço | Criar | Erro propagado |

## Suíte original (20 cenários)

| Arquivo | Cenários |
| --- | --- |
| test/crud.test.mjs | Lista vazia, cadastro, edição, exclusão, validação, persistência, ID inexistente (7) |
| test/app.test.jsx | Cadastro pela interface e busca (2) |
| test/api.test.mjs | Normalização e status inválido (2) |
| test/operations.test.mjs | Criação, filtro, consulta, edição, exclusão, status, indicadores, CSV, ID inexistente (9) |

## Matriz de rastreabilidade

| Arquivo | Cenários |
| --- | ---: |
| Suíte original | 20 |
| test/http.test.mjs | 20 |
| test/edge-cases.test.mjs | 18 |
| test/ui-scenarios.test.jsx | 10 |
| test/storage.test.mjs | 6 |
| Total | 74 |

Critério de aceite: todas as asserções devem passar. O catálogo registra resultados esperados, não resultados de execução. Testes HTTP locais não substituem validação do deploy Vercel.
