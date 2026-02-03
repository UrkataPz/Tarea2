const express = require('express');

let app = express();

// GET 
app.get('/usuario', (req, res) => {
  res.send(`
    <h2>GET</h2>
    <p>Usuario obtenido correctamente</p>
  `);
  console.log('GET: Usuario solicitado');
});

// POST 
app.post('/usuario', (req, res) => {
  res.send(`
    <h2>POST</h2>
    <p>Usuario creado correctamente</p>
  `);
  console.log('POST: Usuario creado');
});

// PUT 
app.put('/usuario', (req, res) => {
  res.send(`
    <h2>PUT</h2>
    <p>Usuario actualizado correctamente</p>
  `);
  console.log('PUT: Usuario actualizado');
});

// DELETE
app.delete('/usuario', (req, res) => {
  res.send(`
    <h2>DELETE</h2>
    <p>Usuario eliminado correctamente</p>
  `);
  console.log('DELETE: Usuario eliminado');
});

app.listen(3000, () => {
  console.log('Server Up...');
});
