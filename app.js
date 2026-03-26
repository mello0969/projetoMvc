const express = require("express"); //Importa o Express
const path = require("path");//Importa o módulo path
const app = express(); //Inicializa a aplicação, criando uma instância do Express.

app.set("view engine", "ejs"); 
//Configura o EJS como o motor de visualização.
app.set("views", path.join(__dirname, "views"));
//Define a pasta de views, indicando onde o Express deve procurar os arquivos de template.
app.use(express.static(path.join(__dirname, "public")));// Serve arquivos estáticos da pasta public

app.use(express.urlencoded({ extended: true }));// Habilita leitura de dados de formulários HTML

const routes = require("./routes/index"); // Importa o arquivo de rotas
app.use("/", routes); // Registra as rotas na raiz da aplicação

app.listen(3000, () => console.log("Servidor em http://localhost:3000")); // Inicia o servidor na porta 3000
