require("dotenv").config();

const db = require("./db");
const port = process.env.PORT || 3000;

const express = require("express");
const app = express();

app.use(express.json());

// Rotas
app.get("/", (req, res) => {
    res.send("Bem vindo ao IFB!!").status(200);
});

// Rota para selecionar alunos
app.get("/alunos", async (req, res) => {
    const alunos = await db.selecionarAlunos();
    res.json(alunos).status(200);
});

//Rota para selecionar alunos por ra
app.get("/aluno/:ra", async (req, res) => {
    const aluno = await db.selecionarAluno(req.params.ra);
    res.json(aluno).status(200);
});

// Rota para adicionar um novo aluno
app.post("/alunos", async (req, res) => {
    await db.adicionarAluno(req.body);
    res.sendStatus(201);
});

// Rota para atualizar um aluno
app.patch("/alunos/:ra", async (req, res) => {
    await db.atualizarAluno(req.params.ra, req.body);
    res.sendStatus(200);
});

// Rota para excluir um aluno
app.delete("/alunos/:ra", async (req, res) => {
    await db.excluirAluno(req.params.ra);
    res.sendStatus(204);
})

// LISTEN
app.listen(port, () => {
    console.log(`Servidor rodando na porta http://localhost:${port}`);
});