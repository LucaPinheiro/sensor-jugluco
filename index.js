import express from "express";
const app = express();
const port = 3000;

// Middleware para parse de JSON
app.use(express.json());

// Rota raiz
app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

// Exemplo de rota POST
app.post("/data", (req, res) => {
  const body = req.body;
  res.json({ received: body });
});

// Endpoint para receber os dados do Juggluco
app.post("/api/glucose", (req, res) => {
  console.log("Nova leitura:", req.body);
  res.status(200).send({ ok: true });
});

// Iniciando o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});


