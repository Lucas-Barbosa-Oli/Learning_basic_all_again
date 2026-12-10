import ativos from "../ativos.js";

function normalizarTexto(texto) {
  // 1. Remova os espaços das pontas e converta para minúsculas.
}

function listarNomes(lista) {
  // 2. Crie uma lista só com a propriedade nome de cada item.
}

function buscarPorNome(lista, consulta) {
  // 3. Use normalizarTexto para preparar a consulta e cada nome.
}

function listarDescricoesDaOrigem(lista, origem) {
  // 4. Filtre por origem e devolva a descrição de cada item filtrado.
}

console.log("1 · Termo normalizado", normalizarTexto("  VENDAS  "));
console.log("2 · Nomes", listarNomes(ativos));
console.log("3 · Busca por vendas", buscarPorNome(ativos, "  VENDAS  "));
console.log("3 · Busca por estoque", buscarPorNome(ativos, "esto"));
console.log("3 · Busca por compras", buscarPorNome(ativos, "compras"));
console.log("3 · Busca vazia", buscarPorNome(ativos, " "));
console.log(
  "4 · Descrições de Analytics Cloud",
  listarDescricoesDaOrigem(ativos, "Analytics Cloud"),
);
