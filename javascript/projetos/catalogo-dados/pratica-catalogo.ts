// Copie este arquivo para https://www.typescriptlang.org/play e clique em Run.
// Os dados são fictícios. Você pode alterar uma chamada por vez e executar de novo.

// A barra vertical permite escolher uma das duas origens.
type Origem = "Datasphere" | "Analytics Cloud";

type Ativo = {
  id: number;
  nome: string;
  origem: Origem;
  descricao?: string; // O ponto de interrogação torna esse campo opcional.
};

// Ativo[] significa uma lista de objetos que seguem o tipo Ativo.
const ativos: Ativo[] = [
  {
    id: 1,
    nome: "Vendas mensais",
    origem: "Datasphere",
    descricao: "Visão com o total de vendas por mês.",
  },
  {
    id: 2,
    nome: "Painel de vendas",
    origem: "Analytics Cloud",
  },
  {
    id: 3,
    nome: "Estoque atual",
    origem: "Datasphere",
    descricao: "Quantidade disponível por produto.",
  },
];

function buscarPorNome(ativos: Ativo[], consulta: string): Ativo[] {
  const termo = consulta.trim().toLowerCase();
  if (termo === "") {
    return ativos;
  }

  // filter mantém cada ativo para o qual a condição retorna true.
  return ativos.filter((ativo) => ativo.nome.toLowerCase().includes(termo));
}

function mostrarResultados(resultados: Ativo[]): void {
  console.log("Quantidade de ativos encontrados:", resultados.length);
  for (const ativo of resultados) {
    // Se a descrição estiver ausente, ?? usa o texto à direita.
    const descricao = ativo.descricao ?? "Descrição pendente.";
    console.log(ativo.nome, "|", ativo.origem, "|", descricao);
  }
}

// Antes de clicar em Run, tente prever quais nomes vão aparecer.
mostrarResultados(buscarPorNome(ativos, "  VENDAS  "));

// Exercício 1. Troque a consulta por "esto". Esperado: 1 ativo, Estoque atual.
// Exercício 2. Experimente "   " e depois "compras". Esperado: 3 ativos e depois 0.
// Exercício 3. Acrescente uma descricao ao Painel de vendas. Busque "painel" e
// confira se aparece a sua frase no lugar de "Descrição pendente.".
