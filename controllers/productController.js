const fs   = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB = path.join(__dirname, '../data/db.json');

const read  = ()      => JSON.parse(fs.readFileSync(DB, 'utf-8'));
const write = (data)  => fs.writeFileSync(DB, JSON.stringify(data, null, 2));

// ────────────────────────────────────────────────────────────
// GET /api/products
// filters: category, in_stock, min_price, max_price, search
// pagination: page, limit
// ────────────────────────────────────────────────────────────
const getAll = (req, res) => {
  try {
    const db = read();
    let list = [...db.products];

    // category filter  e.g. ?category=12X36
    if (req.query.category) {
      list = list.filter(p =>
        p.category_name.toLowerCase() === req.query.category.toLowerCase()
      );
    }

    // stock filter  e.g. ?in_stock=true
    if (req.query.in_stock !== undefined) {
      list = list.filter(p => p.in_stock === (req.query.in_stock === 'true'));
    }

    // price range  e.g. ?min_price=100&max_price=400
    if (req.query.min_price) list = list.filter(p => p.price >= +req.query.min_price);
    if (req.query.max_price) list = list.filter(p => p.price <= +req.query.max_price);

    // search title / description  e.g. ?search=wedding
    if (req.query.search) {
      const q = req.query.search.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // pagination
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const total = list.length;
    const data  = list.slice((page - 1) * limit, page * limit);

    res.json({
      success: true,
      total,
      page,
      limit,
      total_pages: Math.ceil(total / limit),
      data
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/products/:id
// ────────────────────────────────────────────────────────────
const getById = (req, res) => {
  try {
    const db      = read();
    const product = db.products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product nahi mila' });
    res.json({ success: true, data: product });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/products
// Body: title, description, price, category_id, stock_count, image_url, tags
// ────────────────────────────────────────────────────────────
const create = (req, res) => {
  try {
    const { title, description, price, category_id, image_url, tags, stock_count } = req.body;

    if (!title || !price || !category_id) {
      return res.status(400).json({
        success: false,
        message: 'title, price aur category_id zaroori hain'
      });
    }

    const db  = read();
    const cat = db.categories.find(c => c.id === category_id);
    if (!cat) return res.status(404).json({ success: false, message: 'Category nahi mili' });

    const newProduct = {
      id            : 'prod-' + uuidv4().slice(0, 8),
      title,
      description   : description   || '',
      price         : Number(price),
      category_id,
      category_name : cat.name,
      in_stock      : Number(stock_count) > 0,
      stock_count   : Number(stock_count) || 0,
      image_url     : image_url || '',
      tags          : tags      || [],
      created_at    : new Date().toISOString()
    };

    db.products.push(newProduct);
    write(db);

    res.status(201).json({ success: true, message: 'Product add ho gaya!', data: newProduct });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// ────────────────────────────────────────────────────────────
// PUT /api/products/:id
// ────────────────────────────────────────────────────────────
const update = (req, res) => {
  try {
    const db  = read();
    const idx = db.products.findIndex(p => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Product nahi mila' });

    const updated = { ...db.products[idx], ...req.body, id: db.products[idx].id };

    // stock_count badla to in_stock bhi update karo
    if (req.body.stock_count !== undefined) {
      updated.in_stock = Number(req.body.stock_count) > 0;
    }

    db.products[idx] = updated;
    write(db);

    res.json({ success: true, message: 'Product update ho gaya!', data: updated });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/products/:id
// ────────────────────────────────────────────────────────────
const remove = (req, res) => {
  try {
    const db  = read();
    const idx = db.products.findIndex(p => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Product nahi mila' });

    const [deleted] = db.products.splice(idx, 1);
    write(db);

    res.json({ success: true, message: 'Product delete ho gaya!', data: deleted });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
