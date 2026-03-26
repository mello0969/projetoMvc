const Produto = require("../models/produtomodel");

exports.listarProdutos = (req, res) => {
  const lista = Produto.listarTodos();
  res.render("produtos", { lista });
};

exports.adicionarProduto = (req, res) => {
  const { nome, preco } = req.body;
  Produto.criar(nome, preco);
  res.redirect("/produtos");
};

exports.deletarProduto = (req, res) => {
  Produto.excluir(req.params.id);
  res.redirect("/produtos");
};
