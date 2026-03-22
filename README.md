# PSD Shop API

## ▶ Chalane ke Steps

```
1. Is folder ko apne PC pe rakh lo
2. Terminal mein is folder ke andar jao
3. npm install
4. npm run dev
5. Browser mein kholo: http://localhost:3000
```

---

## Folder Structure

```
psd-shop/
├── server.js                  ← Main file
├── package.json               ← Dependencies
├── data/
│   └── db.json                ← Database (JSON file)
├── routes/
│   ├── categories.js
│   └── products.js
└── controllers/
    ├── categoryController.js
    └── productController.js
```

---

## API Endpoints

### Categories
```
GET  /api/categories          → Saari 4 categories
GET  /api/categories/:id      → Ek category + uske products
```

### Products
```
GET    /api/products           → Saare products
GET    /api/products/:id       → Ek product
POST   /api/products           → Naya product add
PUT    /api/products/:id       → Update karo
DELETE /api/products/:id       → Delete karo
```

### Filters (GET pe lagate hain)
```
?category=12X36               → Sirf 12X36 wale
?category=18X12               → Sirf 18X12 wale
?in_stock=true                → Stock mein hain wale
?in_stock=false               → Out of stock
?min_price=100                → 100 se zyada price
?max_price=300                → 300 se kam price
?min_price=100&max_price=300  → 100-300 ke beech
?search=wedding               → Title/description search
?page=1&limit=10              → Pagination

Example:
GET /api/products?category=12X36&in_stock=true&page=1&limit=5
```

---

## POST - Naya Product Add Karna

```json
POST /api/products
Content-Type: application/json

{
  "title": "Diwali Banner",
  "description": "Beautiful Diwali banner design",
  "price": 199,
  "category_id": "cat-1",
  "stock_count": 999,
  "image_url": "",
  "tags": ["diwali", "festival"]
}
```

## PUT - Product Update

```json
PUT /api/products/prod-1
Content-Type: application/json

{
  "price": 299,
  "stock_count": 0
}
```
> stock_count 0 karne se in_stock automatically false ho jayega

---

## Category IDs

| Naam   | ID    |
|--------|-------|
| 12X36  | cat-1 |
| 18X12  | cat-2 |
| 45X18  | cat-3 |
| 16X36  | cat-4 |
