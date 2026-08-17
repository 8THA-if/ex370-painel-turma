const express = require("express");

const router = express.Router();

// ─── Tarefa B — Links úteis ───────────────────────────────────────────────────
const links = [{
  "link": "https://www.atacadao.com.br/",
  "nome_do_link":"link do atacadão"
},{
  "link": "https://www.atacadao.com.br/2",
  "nome_do_link":"link do atacadão2"
}];
let proximoId = 2;


router.get("/", (req, res) => {



  res.status(200).json({links});
});

router.post("/links", (req, res) => {

  const dados= req.body
  
  if(dados.link === "" || dados.nome_do_link === ""  ){res.status(400).json({erro:"faltou o link ou o seu nome"})}
  else{
  links[proximoId] = req.body
  proximoId++}

  res.status(201).json({ erro: "links criados" });
});

module.exports = router;
