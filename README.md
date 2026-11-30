# EngSoftware CRUD — Full Stack
Projeto acadêmico de Engenharia de Software com React, Vite, Express, TDD e LocalStorage.
**[Aplicação online](https://engcrud.vercel.app)** · **[Swagger](https://engcrud.vercel.app/swagger.html)** · [Documentação técnica](DOCUMENTACAO.md) · [Relatório](RELATORIO.md)

## Funcionalidades
Cadastro, consulta, edição, exclusão, telefone, status ativo/inativo, busca por nome/e-mail/telefone, filtros, indicadores e exportação CSV dos resultados filtrados.

## Arquitetura
```mermaid
flowchart LR
 U[Usuário] --> R[React]
 R --> E[Express API]
 E --> R
 R --> C[Classe CRUD]
 C --> L[LocalStorage]
```
O backend processa operações CRUD sem estado; o frontend persiste as listas retornadas no LocalStorage. Não existe banco de dados ou armazenamento de clientes no servidor.

## Execução
Node.js 22+.
```bash
git clone https://github.com/brunoschumacherf/Engsoftwarecrud.git
cd Engsoftwarecrud
npm install
npm run dev
```
Vite integra o Express no ambiente de desenvolvimento. Na Vercel, api/clientes.js é uma função serverless.

## API REST
| Método | Rota | Finalidade |
| --- | --- | --- |
| GET | /api/clientes | Informações do serviço |
| POST | /api/clientes | Validação e normalização |
| GET | /api/health | Saúde do serviço |
| POST | /api/clientes/criar | Criar |
| POST | /api/clientes/listar | Listar e filtrar |
| POST | /api/clientes/consultar | Consultar ID |
| PUT | /api/clientes/editar | Editar |
| DELETE | /api/clientes/excluir | Excluir |
| PATCH | /api/clientes/status | Alterar status |
| POST | /api/clientes/estatisticas | Indicadores |
| POST | /api/clientes/exportar | CSV |

As operações recebem a lista local em `clientes`, e conforme a operação, `id`, `dados`, `busca` ou `status`. O frontend usa criação, edição e exclusão remotas; busca, indicadores e exportação continuam disponíveis localmente.
A API não mantém registros. Swagger UI está em /swagger.html e o contrato OpenAPI em /openapi.json.

## Testes e TDD
```bash
npm test
```
A suíte contém 74 cenários definidos: 20 originais e 54 adicionais (20 integração HTTP, 18 regras e casos-limite, 10 interface e 6 armazenamento). Consulte o [catálogo BDD de cenários](CENARIOS_DE_TESTE.md). O histórico registra testes antes dos módulos correspondentes. Red define comportamento, Green implementa e Refactor melhora a estrutura mantendo o comportamento.

## Documentação e build
```bash
npm run docs
npm run build
```
Abra docs/index.html para JSDoc. O build está em dist/. Consulte DOCUMENTACAO.md para detalhes.

## Limitações
Dados locais não são sincronizados. A validação envia nome, e-mail, telefone e status ao backend; utilize dados fictícios. Limpar dados do navegador remove os registros.