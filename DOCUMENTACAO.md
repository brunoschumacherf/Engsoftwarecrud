# Documentação técnica
## Arquitetura
React gerencia formulário, busca, filtros e indicadores. Express valida e normaliza entradas por HTTP. A classe CRUD persiste no LocalStorage, chave clientes-v1.
## Modelo
Cliente: id (UUID), nome, email, telefone opcional e status ativo/inativo. Registros antigos sem status são tratados como ativos na interface.
## API
GET /api/clientes retorna informações do serviço. POST /api/clientes recebe JSON com nome, email, telefone e status. Retorna 200 com dados normalizados ou 400 com erro de validação. Não cria registros no servidor.
```json
{"nome":"Ana","email":"ana@example.com","telefone":"71999999999","status":"ativo"}
```
Swagger UI: /swagger.html. Contrato: /openapi.json.
## Classe CRUD
| Método | Finalidade |
| --- | --- |
| constructor(storage) | Injeta armazenamento |
| listar() | Retorna registros |
| criar(dados) | Valida, gera UUID e persiste |
| editar(id,dados) | Atualiza registro existente |
| excluir(id) | Remove registro existente |
## Interface
O formulário chama POST antes de persistir. Busca e filtros operam sobre registros locais. Indicadores contam todos os registros. CSV exporta a seleção filtrada com escape de aspas e proteção básica contra fórmulas.
## Testes
npm test executa Vitest, com armazenamento em memória, jsdom e mock de fetch na interface. Os testes do backend verificam diretamente a função de validação.
## JSDoc
npm run docs gera docs/index.html.