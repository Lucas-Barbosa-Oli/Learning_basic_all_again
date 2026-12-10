function buscarPorNome(lista, consulta) {
  const termo = consulta.trim().toLowerCase();
  return lista.filter((ativo) => ativo.nome.toLowerCase().includes(termo));
}

module.exports = { buscarPorNome };
