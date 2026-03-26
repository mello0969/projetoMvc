const express = require("express");
const router = express.Router();
const controller = require("../controllers/produtocontroller");

router.get("/", (req, res) => res.render("home"));
router.get("/sobre", (req, res) => res.render("sobre"));
router.get("/contato", (req, res) => res.render("contato"));

router.get("/produtos", controller.listarProdutos);
router.post("/produtos/novo", controller.adicionarProduto);
router.get("/produtos/deletar/:id", controller.deletarProduto);

module.exports = router;
