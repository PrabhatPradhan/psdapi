const express = require('express');
const cors    = require('cors');

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────────────────
app.use('/api/categories', require('./routes/categories'));
app.use('/api/products',   require('./routes/products'));

// ── Home ────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message : '✅ PSD Shop API chal rahi hai!',
    version : '1.0.0',
    endpoints: {
      categories: [
        'GET  /api/categories',
        'GET  /api/categories/:id'
      ],
      products: [
        'GET    /api/products',
        'GET    /api/products/:id',
        'POST   /api/products',
        'PUT    /api/products/:id',
        'DELETE /api/products/:id'
      ],
      filters: [
        '/api/products?category=12X36',
        '/api/products?in_stock=true',
        '/api/products?min_price=100&max_price=500',
        '/api/products?search=wedding',
        '/api/products?page=1&limit=10'
      ]
    }
  });
});

// ── 404 ─────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route nahi mili' });
});

// ── Global Error ────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error', error: err.message });
});

app.listen(PORT, () => {
  console.log(`✅ PSD Shop API: http://localhost:${PORT}`);
});

module.exports = app;
