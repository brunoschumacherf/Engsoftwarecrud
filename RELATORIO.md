# Relatório acadêmico — Testes e TDD

## 1. Introdução
A qualidade do software depende da capacidade de verificar seu comportamento e detectar regressões durante a evolução. Testes automatizados permitem repetir verificações de forma consistente. Test-Driven Development (TDD) é uma metodologia que utiliza testes como especificação executável antes da implementação.

## 2. Metodologia
O ciclo Red–Green–Refactor é composto pela definição de testes para comportamentos ainda ausentes, implementação suficiente para atender esses comportamentos e melhoria estrutural preservando as funcionalidades. O histórico Git deste projeto registra a criação dos testes antes dos módulos correspondentes. A separação entre regras, armazenamento e interface oferece uma base para refatorações protegidas por testes.

## 3. Ferramentas
React 19 foi utilizado para a interface e gerenciamento de estado; Vite para desenvolvimento e geração do build; JavaScript para as regras de negócio; Vitest para execução dos testes; React Testing Library e jsdom para simulação de interações; Git e GitHub para versionamento; JSDoc para documentação. O LocalStorage substitui a necessidade de banco de dados no escopo didático.

## 4. Desenvolvimento
O fragmento de software consiste em um cadastro de clientes com as quatro operações CRUD: criação, leitura, atualização e exclusão. Cada registro possui identificador UUID, nome e e-mail. A classe CRUD concentra regras de validação e armazenamento, enquanto o componente React apresenta os dados e recebe interações.

O armazenamento é injetado no construtor da classe. Em testes, um Map simula getItem e setItem; na aplicação, o LocalStorage mantém os registros JSON. Essa decisão reduz o acoplamento ao navegador e permite verificar a lógica isoladamente.

## 5. Estratégia de testes
Foram definidos sete cenários unitários: lista vazia, cadastro e consulta, edição, exclusão, validação, persistência entre instâncias e exclusão de ID inexistente. Um cenário de interface verifica o preenchimento do formulário, envio e apresentação do cliente. Os resultados esperados e comandos de reprodução estão no README. A execução é realizada por npm test, com relatório do Vitest no terminal.

## 6. Documentação e distribuição
O código inclui comentários JSDoc. O comando npm run docs gera documentação HTML consultável em docs/index.html. A referência técnica também está disponível em DOCUMENTACAO.md. Swagger não se aplica à arquitetura por não haver API REST. O endereço informado para demonstração é https://engcrud.vercel.app.

## 7. Conclusão
O projeto demonstra como especificar comportamentos por testes automatizados e organizar um sistema de pequeno porte em camadas. A persistência local simplifica a infraestrutura, mas limita o compartilhamento dos registros entre dispositivos. A documentação e o versionamento tornam o trabalho reproduzível e facilitam sua manutenção.

## Referências
- BECK, Kent. Test Driven Development: By Example. Addison-Wesley, 2002.
- React: https://react.dev/
- Vite: https://vite.dev/
- Vitest: https://vitest.dev/
- Testing Library: https://testing-library.com/
- JSDoc: https://jsdoc.app/
- MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
