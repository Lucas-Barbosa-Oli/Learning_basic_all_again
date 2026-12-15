const ativos = [
    { id: 1, nome: "Vendas mensais", origem: "Datasphere" },
    { id: 2, nome: "Painel de vendas", origem: "Analytics Cloud" },
    { id: 3, nome: "Estoque atual", origem: "Datasphere" }
];

function buscarPorNome(ativos, consulta) {
    const termo = consulta.trim().toLowerCase();
    return ativos.filter(ativo => ativo.nome.toLowerCase().includes(termo));
}

const encontrados = buscarPorNome(ativos, "  VENDAS  ");
console.log(encontrados.map(ativo => ativo.nome));

console.log(ativos[0].nome);
console.log(ativos.length);
for (const ativo of ativos) {
    console.log(ativo.origem);
}

export { };
