const fs   = require('fs');
const path = require('path');

const DB = path.join(__dirname, '../data/db.json');

const read  = () => JSON.parse(fs.readFileSync(DB, 'utf-8'));

// GET /api/categories
const getAll = (req, res) => {
  try {
    const { categories } = read();
    res.json({ success: true, count: categories.length, data: categories });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// GET /api/categories/:id  →  category + uske products
const getById = (req, res) => {
  try {
    const db  = read();
    const cat = db.categories.find(c => c.id === req.params.id);
    if (!cat) return res.status(404).json({ success: false, message: 'Category nahi mili' });

    const products = db.products.filter(p => p.category_id === cat.id);
    res.json({ success: true, data: { ...cat, products } });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { getAll, getById };
