const ativos = [
    { id: 1, nome: "Vendas mensais", origem: "Datasphere" },
    { id: 2, nome: "Painel de vendas", origem: "Analytics Cloud" },
    { id: 3, nome: "Estoque atual", origem: "Datasphere" }
];

// function buscarPorNome(ativos, consulta) {
//     const termo = consulta.trim().toLowerCase();
//     return ativos.filter(ativo => ativo.nome.toLowerCase().includes(termo));
// }

/* function buscarPorOrigem(ativos, origem) {
    return ativos.filter(ativo => ativo.origem === origem);
} */

// const resultado = buscarPorOrigem(ativos, "Datasphere");

// console.log(resultado);

// "const encontrados = buscarPorOrigem(ativos,   );"
// "console.log(encontrados.map(ativo => ativo.nome));"

// function buscarPorId(ativos, id) {
//     return ativos.find(ativo => ativo.id === id)
// }

// const resultado = buscarPorId(ativos, 2)

// console.log(resultado)

// function buscarMaioresQue(ativos, numero) {
//     return ativos.filter(ativo => ativo.id > numero)
// }

// const resultado = buscarMaioresQue(ativos, 4)
// console.log(resultado)

// function listarNomesPorOrigem(ativos, origem) {
//     return ativos.filter(ativo => ativo.origem === origem).map(ativo => ativo.nome);
// }

// const resultado = listarNomesPorOrigem(ativos, "Datasphere")
// console.log(resultado)

function listarNomesPorId(ativos, numero) {
    return ativos.filter(ativo => ativo.id > numero).map(ativo => ativo.nome)
}

const resultado = listarNomesPorId(ativos, 1);

console.log(resultado);
export { };

