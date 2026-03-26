let produtos = [
  { id: 1, nome: "Teclado Mecânico", preco: 250.0 },
  { id: 2, nome: "Mouse Gamer", preco: 150.0 },
];

class Produto {
  // Retorna a lista completa
  static listarTodos() {
    return produtos;
  }

  // Cria um novo objeto e coloca no array
  static criar(nome, preco) {
    const novo = {
      id: Date.now(), // Gera um ID único baseado no tempo
      nome,
      preco: parseFloat(preco),
    };
    produtos.push(novo);
  }

  // Remove do array filtrando pelo ID
  static excluir(id) {
    produtos = produtos.filter((p) => p.id != id);
  }
}

module.exports = Produto;
