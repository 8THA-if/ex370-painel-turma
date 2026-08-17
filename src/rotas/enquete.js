const express = require("express");

const router = express.Router();

// ─── Tarefa C — Enquete rápida ────────────────────────────────────────────────
// Armazenamento EM MEMÓRIA (não use banco de dados neste trabalho).
// As opções já vêm cadastradas; vocês podem trocar os nomes se quiserem.
const opcoes = [
  { "nome": "Presencial", votos: 2},
  { "nome": "Remoto", votos: 4 },
  { "nome": "Híbrido", votos: 5 },
  {"nome": ""}
];

// GET /enquete — retorna as opções com a contagem de votos.
router.get("/", (req, res) => {
  res.status(200).json({opcoes})

});

router.post("/voto", (req, res) => {
  // 1. Desestrutura a opção enviada no body (ex: { "opcao": "Presencial" })
  const { opcao } = req.body;

  if (!opcao) {
    return res.status(400).json({ erro: "Informe a opção desejada no corpo da requisição." });
  }

  // 2. Busca no array global ignorando espaços e maiúsculas/minúsculas
  const opcaoEncontrada = opcoes.find(
    (item) => item.nome.trim().toLowerCase() === opcao.trim().toLowerCase()
  );

  if (!opcaoEncontrada) {
    return res.status(400).json({ erro: "Opção inválida ou não encontrada." });
  }

  // 3. Incrementa o contador de votos
  opcaoEncontrada.votos += 1;

  return res.status(200).json({ mensagem: "Voto computado com sucesso!", opcoes });
});

module.exports = router;



