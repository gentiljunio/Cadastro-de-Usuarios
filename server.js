const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("database.db");

db.run(`
CREATE TABLE IF NOT EXISTS usuarios (
id INTEGER PRIMARY KEY AUTOINCREMENT,
nome TEXT,
email TEXT
)
`);

app.get("/usuarios", (req, res) => {
db.all("SELECT * FROM usuarios", [], (err, rows) => {
if (err) throw err;
res.json(rows);
});
});

app.post("/usuarios", (req, res) => {
const { nome, email } = req.body;

db.run(
"INSERT INTO usuarios(nome,email) VALUES (?,?)",
[nome, email],
function (err) {
if (err) throw err;
res.json({ id: this.lastID });
}
);
});

app.put("/usuarios/:id", (req, res) => {
const { nome, email } = req.body;
const id = req.params.id;

db.run(
"UPDATE usuarios SET nome=?, email=? WHERE id=?",
[nome, email, id],
(err) => {
if (err) throw err;
res.json({ mensagem: "Usuário atualizado" });
}
);
});

app.delete("/usuarios/:id", (req, res) => {
const id = req.params.id;

db.run("DELETE FROM usuarios WHERE id=?", id, (err) => {
if (err) throw err;
res.json({ mensagem: "Usuário removido" });
});
});

app.listen(PORT, () => {
console.log("Servidor rodando em http://localhost:3000");
});