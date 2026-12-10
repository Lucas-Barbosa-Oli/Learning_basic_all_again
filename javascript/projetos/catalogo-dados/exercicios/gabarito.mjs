import ativos from "../ativos.js";

function normalizarTexto(texto) {
  return texto.trim().toLowerCase();
}

function listarNomes(lista) {
  return lista.map((ativo) => ativo.nome);
}

function buscarPorNome(lista, consulta) {
  const termo = normalizarTexto(consulta);
  return lista.filter((ativo) => {
    const nome = normalizarTexto(ativo.nome);
    return nome.includes(termo);
  });
}

function listarDescricoesDaOrigem(lista, origem) {
  const filtrados = lista.filter((ativo) => ativo.origem === origem);
  return filtrados.map((ativo) => ativo.descricao ?? "Sem descrição");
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
