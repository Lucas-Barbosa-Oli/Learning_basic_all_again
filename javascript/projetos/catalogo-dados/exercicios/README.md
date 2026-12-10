# Exercícios de JavaScript · Catálogo de dados

Use os três ativos fictícios de [ativos.js](../ativos.js). Na pasta deste README, rode `node exercicios.mjs`. Abra [exercicios.mjs](exercicios.mjs), resolva uma função por vez e execute de novo para comparar as saídas. Cada função começa retornando `undefined` até você preenchê-la.

## 1. Prepare um termo de busca

Implemente `normalizarTexto(texto)` para remover os espaços das pontas e converter o texto em minúsculas. Com `"  VENDAS  "`, o retorno esperado é `"vendas"`. Use `trim()` e `toLowerCase()`.

## 2. Extraia os nomes da lista

Implemente `listarNomes(ativos)` para obter o campo `nome` de cada objeto. Use `for...of` ou `map()`. Com os dados do exercício, o resultado esperado é `["Vendas mensais", "Painel de vendas", "Estoque atual"]`.

## 3. Encontre ativos pelo nome

Implemente `buscarPorNome(ativos, consulta)` para devolver os objetos cujo nome contém a consulta. Normalize o nome e a consulta com a função do exercício 1. Use `filter()` e `includes()`. Antes de executar, preveja os nomes retornados para cada consulta.

| Consulta | IDs esperados |
|---|---|
| `"  VENDAS  "` | 1, 2 |
| `"esto"` | 3 |
| `"compras"` | Lista vazia |
| `" "` | 1, 2, 3 |

## 4. Mostre as descrições por origem

Implemente `listarDescricoesDaOrigem(ativos, origem)`. Primeiro filtre por origem com `===`. Depois monte uma lista com a descrição de cada resultado. Use `"Sem descrição"` quando o campo estiver ausente. Para `"Analytics Cloud"`, o retorno esperado é `["Sem descrição"]`. Para `"Origem desconhecida"`, a lista fica vazia.

## Confira seu raciocínio

Depois de tentar, rode `node gabarito.mjs`. Compare sua implementação com o [gabarito](gabarito.mjs) e explique em voz alta por que a busca por `"vendas"` encontra os ativos 1 e 2 mesmo quando o usuário digita letras maiúsculas.
