const ativos = require("./ativos.js");
const { buscarPorNome } = require("./catalogo.js");

test("encontra vendas mesmo com espaços e maiúsculas", () => {
  const encontrados = buscarPorNome(ativos, "  VENDAS  ");

  expect(encontrados.map((ativo) => ativo.id)).toEqual([1, 2]);
});

test("mostra todos os ativos quando a consulta está em branco", () => {
  const encontrados = buscarPorNome(ativos, "   ");

  expect(encontrados.map((ativo) => ativo.id)).toEqual([1, 2, 3]);
});

test("retorna uma lista vazia quando a busca não encontra correspondências", () => {
  expect(buscarPorNome(ativos, "financeiro")).toEqual([]);
});
