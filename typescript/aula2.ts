const ativos = [
    { id: 1, nome: "Vendas mensais", origem: "Datasphere" },
    { id: 2, nome: "Painel de vendas", origem: "Analytics Cloud" },
    { id: 3, nome: "Estoque atual", origem: "Datasphere" },
    { id: 4, nome: "Estoque futuro", origem: "Datasphere"}
];

console.log(ativos[0].nome);
console.log(ativos.length);
for (const ativo of ativos) {
    console.log(ativo.nome);
    console.log(ativo.origem);
}

export { };

