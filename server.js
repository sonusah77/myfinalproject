const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
 
const app = express();
app.use(cors());
app.use(express.json());
 
// Serve your frontend files
app.use(express.static(__dirname));
 
// ==============================
// MySQL Connection
// ==============================
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'sonusah77',   // <- your password
  database: 'supply_chain'
});
 
db.connect(err => {
  if (err) {
    console.log('❌ DB Error:', err.message);
  } else {
    console.log('✅ MySQL Connected!');
  }
});
 
// ==============================
// PRODUCTS API
// ==============================
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM products', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
 
app.post('/api/products', (req, res) => {
  const { name, qty, supplier } = req.body;
  db.query(
    'INSERT INTO products (name, quantity, supplier) VALUES (?, ?, ?)',
    [name, qty, supplier],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId });
    }
  );
});
 
app.delete('/api/products/:id', (req, res) => {
  db.query('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Deleted' });
  });
});
 
// ==============================
// ORDERS API
// ==============================
app.get('/api/orders', (req, res) => {
  db.query('SELECT * FROM orders', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
 
app.post('/api/orders', (req, res) => {
  const { product, qty, status } = req.body;
  db.query(
    'INSERT INTO orders (product_name, quantity, status) VALUES (?, ?, ?)',
    [product, qty, status],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId });
    }
  );
});
 
// ==============================
// SUPPLIERS API
// ==============================
app.get('/api/suppliers', (req, res) => {
  db.query('SELECT * FROM suppliers', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
 
app.post('/api/suppliers', (req, res) => {
  const { name, email, phone, product_supplied } = req.body;
  db.query(
    'INSERT INTO suppliers (name, email, phone, product_supplied) VALUES (?, ?, ?, ?)',
    [name, email, phone, product_supplied],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId });
    }
  );
});
 
app.listen(3000, () => console.log('🚀 Server running at http://localhost:3000'));
 