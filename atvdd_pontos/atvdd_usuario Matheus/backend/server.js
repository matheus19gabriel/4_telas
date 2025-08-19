const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db'); // importa a conexão MySQL
const PORT = 3000;

app.use(cors());
app.use(express.json());

// GET /dados → Lista todos os registros
app.get('/dados', (req, res) => {
  db.query('SELECT * FROM dados', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET /dados/:id → Busca registro por ID
app.get('/dados/:id', (req, res) => {
  db.query('SELECT * FROM dados WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: 'Registro não encontrado' });
    res.json(results[0]);
  });
});

// POST /dados → Cria novo registro
app.post('/dados', (req, res) => {
  const { nome, descricao } = req.body;
  db.query(
    'INSERT INTO dados (nome, descricao) VALUES (?, ?)',
    [nome, descricao],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({
        id: result.insertId,
        nome,
        descricao
      });
    }
  );
});

// PUT /dados/:id → Atualiza registro
app.put('/dados/:id', (req, res) => {
  const { nome, descricao } = req.body;
  db.query(
    'UPDATE dados SET nome = ?, descricao = ? WHERE id = ?',
    [nome, descricao, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: 'Registro não encontrado' });
      res.json({ id: req.params.id, nome, descricao });
    }
  );
});

// DELETE /dados/:id → Remove registro
app.delete('/dados/:id', (req, res) => {
  db.query('DELETE FROM dados WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Registro não encontrado' });
    res.status(204).send();
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
