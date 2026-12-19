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