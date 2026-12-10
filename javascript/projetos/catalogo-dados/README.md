# Catálogo de dados para praticar JavaScript e TypeScript

Estudo prático inspirado no catálogo do SAP Business Data Cloud. Os três ativos fictícios representam dois sistemas de origem. Ao longo de quatro semanas, você usa a mesma busca para aprender a linguagem, entender uma API e testar o comportamento.

## Onde começar

1. Leia as três primeiras aulas do [caderno de estudos](guia-estudos-sap.md) e rode os exemplos de JavaScript.
2. Resolva os [exercícios com gabarito](exercicios/README.md). Antes de executar, anote quais resultados você espera.
3. Na semana de TypeScript, copie o [exemplo comentado](pratica-catalogo.ts) para o Playground. Rode a busca, mude a consulta e experimente passar um número num lugar que recebe texto. [TypeScript Playground](https://www.typescriptlang.org/play)
4. Na semana de Node.js, rode a API abaixo. Na semana de testes, veja o Jest verificar a mesma lógica.
5. Reserve uma sessão para praticar o [simulado em português e inglês](entrevista.md). Se a conversa estiver próxima, use o plano de duas horas no caderno.

## Rode a API local

Com Node.js 22 ou mais recente, execute na raiz do repositório:

```bash
cd javascript/projetos/catalogo-dados
node servidor.js
```

A busca usa apenas módulos que já vêm com o Node. Abra o [exemplo com a consulta vendas](http://127.0.0.1:3000/assets?q=vendas) e experimente mudar o valor de `q`.

| Caminho | Resultado esperado |
|---|---|
| `/assets?q=vendas` | Vendas mensais e Painel de vendas |
| `/assets?q=estoque` | Estoque atual |
| `/assets?q=financeiro` | Status 200 com uma lista vazia |
| `/assets` | Os três ativos |
| `/outra-rota` | Status 404 |

O [servidor](servidor.js) lê a consulta e pede ao [catálogo](catalogo.js) que filtre a lista. Depois, o servidor devolve o resultado como JSON. Use **Ctrl+C** para encerrar.

## Confira com Jest e TypeScript

Na mesma pasta, instale as ferramentas de desenvolvimento e execute as verificações:

```bash
npm ci
npm test
npm run verificar:ts
```

O Jest roda três [testes](catalogo.test.js): busca com espaços e maiúsculas, consulta em branco e consulta sem resultados. Depois, o compilador confere os tipos do exemplo do Playground em modo estrito.

### Acompanhe o progresso

- [ ] Explicar como a busca em JavaScript usa `trim`, `toLowerCase` e `filter`.
- [ ] Acrescentar um ativo válido ao exemplo e explicar um erro do editor.
- [ ] Inspecionar uma resposta da API e distinguir um resultado vazio de uma rota inexistente.
- [ ] Acrescentar um teste próprio e explicar o caso em inglês.

O [cronograma de quatro semanas](guia-estudos-sap.md#cronograma-de-quatro-semanas) inclui a leitura guiada de SAPUI5 e o exercício de planejar um teste no navegador com TestCafe.
