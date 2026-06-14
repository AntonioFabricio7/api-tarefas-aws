const express = require("express");
const app = express();

app.use(express.json());

const tarefas = [];

// ROTA GET; LER/ Listar todas as tarefas
app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

// RoTA POST; CRIAR uma nova tarefa
app.post("/tarefas", (req, res) => {
  const novaTarefa = req.body;
  tarefas.push(novaTarefa);

  res.status(201).json({
    mensagem: "Tarefa criada com sucesso!",
    tarefa: novaTarefa,
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
