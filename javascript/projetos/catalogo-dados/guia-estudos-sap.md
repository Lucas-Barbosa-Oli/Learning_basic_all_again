# Caderno de JavaScript e TypeScript para o STAR da SAP

Este roteiro começa pela revisão de JavaScript e usa um catálogo fictício para praticar tecnologias relacionadas ao SAP Business Data Cloud. Reserve de 45 a 60 minutos por sessão. Se a entrevista vier antes, use o roteiro de dois dias no final.

## Aula 1 · Rode suas primeiras linhas

Use o [Playground oficial do TypeScript](https://www.typescriptlang.org/play). Apague o exemplo, cole o trecho abaixo e clique em **Run**. Veja a saída na aba **Logs**. Para os exemplos de JavaScript, você também pode usar o console do navegador. Execute cada bloco separadamente, salvo quando a instrução pedir para acrescentar linhas.

```js
const nome = "Vendas mensais";
let quantidade = 0;
const publicado = true;

if (publicado) {
  quantidade = quantidade + 1;
}

console.log(nome);
console.log(quantidade);
```

Um **valor** pode ser um texto (`string`), um número (`number`) ou verdadeiro/falso (`boolean`). `const` dá um nome a um valor e impede que você reatribua esse nome. `let` permite a reatribuição. `=` atribui e `===` compara. `if` executa o bloco entre chaves quando a condição é verdadeira. `console.log` mostra um resultado.

**Pratique.** Antes de rodar, tente prever a saída. Mude `publicado` para `false`. Na primeira execução aparece `1`, na segunda aparece `0`. O nome aparece nas duas.

## Aula 2 · Represente ativos com objetos e listas

Um **objeto** reúne informações do mesmo item em propriedades. Um **array** é uma lista. O primeiro item de uma lista tem índice zero.

```js
const ativos = [
  { id: 1, nome: "Vendas mensais", origem: "Datasphere" },
  { id: 2, nome: "Painel de vendas", origem: "Analytics Cloud" },
  { id: 3, nome: "Estoque atual", origem: "Datasphere" }
];

console.log(ativos[0].nome);
console.log(ativos.length);
for (const ativo of ativos) {
  console.log(ativo.origem);
}
```

**Pratique.** Acrescente à lista uma quarta entrada fictícia e altere o código para imprimir o nome de cada ativo. Com quatro entradas, `ativos.length` vale `4`. Para os exercícios seguintes, volte aos três ativos originais.

## Aula 3 · Transforme a busca em uma função

Uma **função** recebe entradas, chamadas parâmetros, e pode devolver um resultado com `return`. A busca abaixo recebe uma lista e um termo. Acrescente este trecho ao array da Aula 2. Este é um exemplo de JavaScript. No Playground, selecione o modo JavaScript para esta aula ou use o console do navegador.

```js
function buscarPorNome(ativos, consulta) {
  const termo = consulta.trim().toLowerCase();
  return ativos.filter(ativo => ativo.nome.toLowerCase().includes(termo));
}

const encontrados = buscarPorNome(ativos, "  VENDAS  ");
console.log(encontrados.map(ativo => ativo.nome));
```

Leia a função de dentro para fora. `trim()` tira os espaços nas pontas. `toLowerCase()` transforma o texto em minúsculas. `includes()` responde se o nome contém o termo. `filter()` percorre a lista e mantém cada item para o qual a função de decisão devolve `true`. A seta `=>` escreve essa pequena função. Por fim, `map()` transforma cada objeto encontrado no nome que queremos imprimir.

| Consulta | Resultado com os três ativos |
|---|---|
| `"  VENDAS  "` | Vendas mensais, Painel de vendas |
| `"estoque"` | Estoque atual |
| `"financeiro"` | Lista vazia |
| `"   "` | Os três ativos. Após o `trim()`, o termo é vazio, e todo texto contém a string vazia. |

**Pratique.** Escreva uma função que recebe um sistema de origem e retorna seus ativos. Um gabarito possível é `return ativos.filter(ativo => ativo.origem === origem);`. Outra operação frequente é `find()`, que retorna o primeiro item correspondente ou `undefined` quando nenhum corresponde. Compare as saídas de `ativos.find(ativo => ativo.id === 2)` e `ativos.find(ativo => ativo.id === 99)`.

## Aula 4 · Passe a mesma busca para TypeScript

Um **tipo** descreve os valores que fazem sentido em uma posição do código. Escreva os tipos no Playground em modo TypeScript. Use o [exemplo completo](pratica-catalogo.ts) para executar a busca com os dados e as chamadas.

```ts
type Origem = "Datasphere" | "Analytics Cloud";

type Ativo = {
  id: number;
  nome: string;
  origem: Origem;
  descricao?: string;
};

function buscarPorNome(ativos: Ativo[], consulta: string): Ativo[] {
  const termo = consulta.trim().toLowerCase();
  return ativos.filter(ativo => ativo.nome.toLowerCase().includes(termo));
}
```

- `Ativo[]` é uma lista de ativos. O tipo depois dos parênteses descreve o resultado da função.
- `|` permite uma escolha entre tipos ou valores. Neste exercício, `Origem` aceita os dois nomes de sistema escritos entre aspas.
- `descricao?: string` permite omitir a descrição. Para mostrar um texto alternativo, use `ativo.descricao ?? "Sem descrição"`. O operador `??` usa o valor da direita se o da esquerda for `null` ou `undefined`.
- **Inferência** significa que o TypeScript consegue deduzir tipos. Como `consulta` é uma string, o compilador deduz que `termo` também é.
- A anotação de tipo ajuda durante o desenvolvimento. Dados externos, como a resposta de uma API, precisam ser verificados quando o programa roda. Por exemplo, conferir o tipo de um campo antes de chamar um método de texto.

**Pratique.** Troque um `id` numérico por `"1"` em um item da lista tipada. Leia a mensagem do editor, explique-a em português e corrija o item. Depois remova uma descrição. A ausência de descrição é aceita pelo tipo.

## Aula 5 · Entenda a passagem entre tela e serviço

**HTML** estrutura a página. **CSS** controla a apresentação. **JavaScript** responde, por exemplo, a uma digitação ou clique. **SAPUI5** oferece componentes de interface e mecanismos para ligá-los aos dados. **Fiori** dá as orientações de experiência de uso. **Node.js** executa JavaScript no servidor. **HTTP** permite que a tela peça dados ao serviço. **JSON** é um formato de texto usado para trocá-los.

Uma busca no catálogo passa por quatro passos.

1. A pessoa digita `vendas` e a tela marca a busca como em andamento.
2. A tela envia `GET /assets?q=vendas` ao serviço.
3. O serviço filtra a lista e devolve os resultados.
4. A tela lê o JSON, encerra o estado de carregamento e exibe os itens. Uma resposta de sucesso com `[]` permite exibir “Nenhum resultado”.

Uma **Promise** representa uma operação cujo resultado ficará disponível depois. Uma função `async` devolve uma Promise. `await` espera aquela operação dentro da função. Você pode praticar a mecânica sem servidor executando este bloco sozinho no Playground.

```ts
async function carregarNomes(): Promise<string[]> {
  return ["Vendas mensais", "Painel de vendas"];
}

async function mostrarNomes() {
  console.log("Carregando");
  const nomes = await carregarNomes();
  console.log(nomes);
}

mostrarNomes();
```

Em uma aplicação com o endpoint implementado, a chamada pode ser `const resposta = await fetch("/assets?q=vendas");`. Primeiro verifique `resposta.ok`, depois leia `await resposta.json()`. Uma resposta HTTP 500 também resolve a Promise de `fetch`, por isso seu código precisa tratar esse status. Falhas de rede podem rejeitar a Promise. Use `try/catch` para lidar com falhas e `finally` para encerrar o carregamento. O caminho `/assets` aqui é parte do exercício.

**Pratique.** Desenhe o que acontece desde o clique até aparecerem os dois resultados. Se a lista correta chegou ao navegador, mas um item sumiu da tela, investigue o modelo, os filtros e a exibição. Para conferir o que chegou, olhe a requisição na aba **Network** das ferramentas do navegador.

### Laboratório da semana 3 · Rode a busca no seu computador

Com Node.js instalado, você pode rodar o [servidor pronto](servidor.js) com `node servidor.js` seguindo as instruções do [projeto](README.md). Para montá-lo desde o início, crie um arquivo chamado `servidor.mjs`. Cole nele o array `ativos` da Aula 2, a função JavaScript `buscarPorNome` da Aula 3 e o bloco abaixo. No terminal, entre na pasta do arquivo, rode `node servidor.mjs` e abra `http://localhost:3000/assets?q=vendas` no navegador. Troque `vendas` por `estoque` e confira como a resposta muda. Use Ctrl+C no terminal para encerrar.

```js
import { createServer } from "node:http";

createServer((pedido, resposta) => {
  const url = new URL(pedido.url, "http://localhost");
  if (url.pathname !== "/assets") {
    resposta.writeHead(404);
    resposta.end();
    return;
  }
  const consulta = url.searchParams.get("q") ?? "";
  const resultado = buscarPorNome(ativos, consulta);
  resposta.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  resposta.end(JSON.stringify(resultado));
}).listen(3000, "127.0.0.1");
```

Aqui, `import` carrega uma função de outro módulo, `searchParams.get("q")` lê o texto da busca e `JSON.stringify` transforma a lista em texto JSON para a resposta HTTP. Você pode usar as dependências que acompanham o próprio Node para este laboratório. Nos projetos de UI5 ou Jest, você também verá o **npm**, usado para instalar pacotes e executar os comandos declarados em `package.json`.

### Onde entra o SAPUI5

No tutorial de UI5, a **view** declara os controles visíveis, como campo de busca e lista. O **controller** trata eventos, como pesquisar ou selecionar um item. O **model** disponibiliza dados para a tela. O **data binding** liga propriedades dos controles a valores do model. Para praticar, encontre no tutorial uma lista com binding e um controle de texto que exibe o nome do item. Altere o valor do nome no modelo e observe o que o controle exibe. [Tutoriais de UI5](https://github.com/UI5/tutorials)

## Aula 6 · Verifique o comportamento

Um teste tem uma entrada, uma ação e um resultado esperado. Você já praticou isso ao prever quantos ativos apareciam para cada consulta. No **Jest**, a mesma verificação pode ficar automatizada. Este trecho pressupõe um projeto Jest com `ativos` e `buscarPorNome` disponíveis.

```ts
test("encontra vendas mesmo com espaços e maiúsculas", () => {
  const encontrados = buscarPorNome(ativos, "  VENDAS  ");
  expect(encontrados.map(ativo => ativo.id)).toEqual([1, 2]);
});
```

Para uma verificação **de ponta a ponta** com TestCafe, pense como a pessoa que usa a aplicação. Abra o catálogo, digite `vendas`, verifique que os dois nomes aparecem e abra o detalhe de um resultado. Esse teste exercita a integração entre partes do sistema. No trabalho com outras pessoas, um `README` explica como rodar o projeto e os testes. Git registra as alterações que serão discutidas na revisão de código.

## Cronograma de quatro semanas

Dedique cerca de 10 minutos por sessão para explicar em voz alta o que aprendeu, inclusive em inglês. Os dias abaixo são sessões de estudo e podem ser movidos conforme a data da entrevista.

| Semana | Dia 1 | Dia 2 | Dia 3 | Dia 4 | Dia 5 | Você concluiu quando consegue… |
|---|---|---|---|---|---|---|
| 1 · Revisão de JS e contexto | Console e valores | Condições, funções e retorno | Objetos, arrays e repetição | Busca com `filter`, `map` e strings | Explicar o catálogo e apresentar um projeto real | Alterar uma consulta, prever os nomes e explicar o resultado sem olhar o gabarito |
| 2 · TypeScript | Tipos básicos e inferência | `type Ativo` e propriedades | Lista e função tipadas | União, campo opcional e erros do editor | Resolver o arquivo de prática e explicar uma decisão em inglês | Identificar um erro de tipo e acrescentar um novo ativo válido à lista |
| 3 · Web, Node.js e SAPUI5 | HTTP, JSON e aba Network | Promise, `async/await` e falhas | Node.js e exemplo de serviço | Tutorial UI5 com view, controller e model | Seguir um clique da tela até a resposta e explicar o fluxo | Distinguir resultado vazio, falha de rede e erro de exibição |
| 4 · Testes e entrevista | Três testes de busca com Jest | Um fluxo pelo navegador com TestCafe | Descrever um bug e um aprendizado real | Explicar em inglês o projeto, o catálogo e os testes | Simular conversa e preparar duas perguntas para o gestor | Justificar um teste e explicar uma decisão técnica em uma conversa curta |

### Se a entrevista for em até dois dias

- **Primeira hora** · 15 min para entender a equipe e o catálogo, 30 min para rodar e alterar a busca em JavaScript e 15 min para explicar a saída em voz alta.
- **Segunda hora** · 20 min para ler a versão TypeScript e provocar um erro de tipo, 15 min para praticar um teste de busca e 25 min para falar sobre você, a vaga e uma situação real em equipe.

### Simulado em português e inglês

1. **Para que serve o produto?** “O catálogo ajuda uma pessoa a encontrar um ativo de dados, entender sua origem e decidir se serve para o trabalho dela.” Em inglês, *“A data catalog helps people find data assets and understand where they come from.”*
2. **O que seu código faz?** Mostre o resultado de `vendas` e explique o filtro. Em inglês, *“This function takes a list of assets and a search term. It returns the assets whose names contain that term.”*
3. **O que os tipos acrescentaram?** Mostre a propriedade `id` e o erro que você provocou. Em inglês, *“TypeScript helps me catch mistakes while I’m writing code. In this example, each asset needs a numeric ID.”*
4. **Como você testaria?** Escolha uma busca com resultados e outra vazia. Em inglês, *“I’d test a term that matches two assets and a term that returns an empty list.”*
5. **Como você trabalha com outras pessoas?** Escolha uma história real de aula, projeto ou da dinâmica presencial. Diga o objetivo, o que você fez e como verificaram o resultado. Em inglês, *“Our team needed to [goal]. My part was [contribution]. We checked the result by [what you actually did].”*
6. **Como você usaria o SAP Joule ou um assistente de código?** Na preparação, peça que ele explique uma linha, preveja o resultado você mesmo e confira executando o programa. Em inglês, *“I’d use an assistant to understand unfamiliar code or suggest test cases. Then I’d review the suggestion and run the tests.”*

Para conhecer a rotina da equipe, pergunte *“What is a typical first task for an intern on this team?”* e *“How do developers test changes to the catalog?”*

## Materiais para cada etapa

- **JavaScript e web** · [MDN em português](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide) e [Introdução ao Node.js](https://nodejs.org/learn/getting-started/introduction-to-nodejs).
- **TypeScript** · [Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) e [Playground](https://www.typescriptlang.org/play).
- **Produto** · [Introdução ao SAP Business Data Cloud em português](https://learning.sap.com/courses/introducing-sap-business-data-cloud-br) e [descrição oficial do catálogo](https://github.com/SAP-docs/sap-datasphere/blob/main/docs/Acquiring-Preparing-Modeling-Data/discovering-data-products-and-assets-in-the-catalog-6df42e3.md).
- **Interface e testes** · [Tutoriais UI5 com TypeScript](https://github.com/UI5/tutorials), [primeiros passos com Jest](https://jestjs.io/docs/getting-started) e [primeiros passos com TestCafe](https://testcafe.io/documentation/402635/guides/overview/getting-started).
