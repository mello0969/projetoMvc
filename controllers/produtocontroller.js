const Produto = require("../models/produtomodel"); // Importa o model de Produto

// Controller: lista todos os produtos e renderiza a view
exports.listarProdutos = (req, res) => {
  const lista = Produto.listarTodos();       // Busca todos os produtos do array
  res.render("produtos", { lista });         // Envia a lista para a view "produtos"
};

// Controller: recebe os dados do formulário e cria um novo produto
exports.adicionarProduto = (req, res) => {
  const { nome, preco } = req.body;          // Extrai nome e preço do corpo da requisição
  Produto.criar(nome, preco);                // Chama o model para criar e salvar o produto
  res.redirect("/produtos");                 // Redireciona de volta para a listagem
};

// Controller: recebe o ID pela URL e remove o produto correspondente
exports.deletarProduto = (req, res) => {
  Produto.excluir(req.params.id);            // Chama o model para remover pelo ID
  res.redirect("/produtos");    }             // Redireciona de volta para a listagem
