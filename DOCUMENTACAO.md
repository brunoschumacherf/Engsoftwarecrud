# Documentação técnica

## Modelo de dados

Cada cliente possui identificador UUID, nome e e-mail.

```json
{"id":"d9428888-122b-4a2e-b2d4-77b8011be900","nome":"Ana","email":"ana@example.com"}
```

## Referência da classe CRUD

Importação: `import { CRUD } from './src/crud.mjs'`.

| Método | Parâmetros | Retorno | Comportamento |
| --- | --- | --- | --- |
| constructor | storage | instância CRUD | Configura armazenamento e chave clientes-v1 |
| listar | nenhum | Array de clientes | Lê JSON; retorna lista vazia quando não há registros |
| criar | objeto com nome e email | cliente | Valida, gera UUID e persiste |
| editar | id, objeto com nome e email | undefined | Localiza, valida e substitui registro |
| excluir | id | undefined | Remove registro existente |

Os métodos internos salvar e validar concentram a serialização e a validação. Campos são normalizados com trim. Dados inválidos geram erro; edição ou exclusão com ID inexistente gera erro.

## Exemplo de uso

```javascript
const crud = new CRUD(localStorage);
const cliente = crud.criar({ nome: 'Ana', email: 'ana@example.com' });
console.log(crud.listar());
crud.editar(cliente.id, { nome: 'Ana Silva', email: 'ana@example.com' });
crud.excluir(cliente.id);
```

## Fluxo da interface

App.jsx inicializa a classe CRUD e carrega os registros. O formulário utiliza estados controlados do React. Ao salvar, a interface escolhe criar ou editar, atualiza a lista e limpa o formulário. A exclusão exige confirmação. Erros das operações são mostrados em uma região de alerta.

## Armazenamento

A interface de armazenamento requer getItem e setItem. A implementação real é LocalStorage; a implementação de teste usa Map. A chave utilizada é clientes-v1. Para inspecionar os dados no navegador, abra DevTools > Application > Local Storage e selecione a origem da aplicação.

## Referência gerada

Execute npm install e npm run docs. Abra docs/index.html. Não existem rotas HTTP de CRUD a serem descritas por Swagger/OpenAPI.

## Testabilidade

Os testes unitários isolam a classe com armazenamento em memória. O teste de interface utiliza jsdom, React Testing Library e eventos de preenchimento e envio. Execute npm test para reproduzir os cenários.
