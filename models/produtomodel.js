// Array em memória que simula o banco de dados de produtos
let produtos = [
  { id: 1, nome: "Teclado Mecânico", preco: 250.0 }, // Produto inicial 1
  { id: 2, nome: "Mouse Gamer",      preco: 150.0 }, // Produto inicial 2
];

class Produto {

  // Retorna a lista completa de produtos
  static listarTodos() {
    return produtos; // Devolve o array inteiro
  }

  // Cria um novo produto e adiciona ao array
  static criar(nome, preco) {
    const novo = {
      id: Date.now(),        // Gera um ID único baseado no timestamp atual
      nome,                  // Shorthand: equivale a nome: nome
      preco: parseFloat(preco), // Converte o valor recebido para número decimal
    };
    produtos.push(novo); // Insere o novo produto no array
  }

  // Remove um produto do array filtrando pelo ID
  static excluir(id) {
    produtos = produtos.filter((p) => p.id != id); // Mantém todos exceto o de ID igual
  }
}

module.exports = Produto; // Exporta a classe para uso em outros arquivos