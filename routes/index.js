const express = require("express");                              // Importa o Express
const router = express.Router();                                 // Cria uma instância do roteador
const controller = require("../controllers/produtocontroller");  // Importa o controller de produtos

// Rotas de páginas estáticas
router.get("/",        (req, res) => res.render("home"));        // Rota da página inicial
router.get("/sobre",   (req, res) => res.render("sobre"));       // Rota da página Sobre
router.get("/contato", (req, res) => res.render("contato"));     // Rota da página Contato

// Rotas de produtos (CRUD)
router.get("/produtos",             controller.listarProdutos);  // Lista todos os produtos
router.post("/produtos/novo",       controller.adicionarProduto);// Recebe formulário e cria produto
router.get("/produtos/deletar/:id", controller.deletarProduto);  // Deleta produto pelo ID na URL

module.exports = router; // Exporta o roteador para uso no app.js