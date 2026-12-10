const { createServer } = require("node:http");
const ativos = require("./ativos.js");
const { buscarPorNome } = require("./catalogo.js");

const host = "127.0.0.1";
const porta = 3000;

function responderJson(resposta, status, dados) {
  resposta.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  resposta.end(JSON.stringify(dados));
}

const servidor = createServer((pedido, resposta) => {
  const url = new URL(pedido.url, `http://${host}`);

  if (url.pathname !== "/assets") {
    responderJson(resposta, 404, { erro: "Rota não encontrada." });
    return;
  }

  if (pedido.method !== "GET") {
    resposta.setHeader("Allow", "GET");
    responderJson(resposta, 405, { erro: "Use GET para consultar o catálogo." });
    return;
  }

  const consulta = url.searchParams.get("q") ?? "";
  const resultados = buscarPorNome(ativos, consulta);
  responderJson(resposta, 200, resultados);
});

servidor.listen(porta, host, () => {
  console.log(`Catálogo disponível em http://${host}:${porta}/assets?q=vendas`);
});
