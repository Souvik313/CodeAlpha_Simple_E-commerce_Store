# E-commerce — Full Project (Frontend + Backend)

Monorepo: React (Vite) frontend + Node/Express backend (MongoDB).  
This README is for task submission (internship) and contains setup, API details, and verification steps.

---

## Project overview

Build a basic e‑commerce application with:
- Product listing pages
- Product details page
- Shopping cart (add/remove/update)
- Checkout / Order creation (persisted)
- User registration & login
- Database models for Products, Users, Orders, Categories
- Static product images served by the backend

Frontend: React + Vite (or plain HTML/CSS/JS per assignment requirement).  
Backend: Express.js + MongoDB (Mongoose).

---

## Repository layout

- `frontend/` — React + Vite client
- `backend/`  — Express API, Mongoose models, seed scripts, static images
- `README.md` — this file

---

## Prerequisites

- Node.js 16+ and npm
- MongoDB (local or Atlas)
- PowerShell / terminal (examples below use Windows paths)

---

## Environment (examples)

Create environment files (DO NOT commit secrets).

backend/.env.development.local
```
PORT=5000
NODE_ENV=development
DB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=90d
```

frontend/.env
```
VITE_API_URL=http://localhost:5000
```
Note: Vite requires `VITE_` prefix for env variables.

---

## Run locally (Windows / PowerShell)

1. Backend
```powershell
cd c:\Users\user\OneDrive\Desktop\E-commerce\ecommerce\backend
npm install
# start API (or use nodemon)
npm run dev
```

2. Frontend
```powershell
cd c:\Users\user\OneDrive\Desktop\E-commerce\ecommerce\frontend
npm install
npm run dev
```

- Frontend default: `http://localhost:5173`
- Backend default:  `http://localhost:5000`

---

## API summary (base: `${VITE_API_URL}/api/v1`)

Auth
- POST /auth/signup        — register
- POST /auth/signin        — login

Products
- GET  /products                       — all products
- GET  /products/id/:id                — product by _id
- GET  /products/category/:categoryName — by category name
- POST /products                       — create product (protected)

Categories
- GET  /category
- POST /category                       — create category (protected)

Orders
- POST /orders                         — create order (protected)
- GET  /orders/:id                     — fetch order (protected)

Protected routes expect `Authorization: Bearer <token>` (or cookies depending on implementation).

Example product response:
```json
{
  "success": true,
  "data": {
    "_id": "64...",
    "name": "Electric Kettle",
    "price": 29.99,
    "productImage": "/images/kettle.jpg",
    "category": { "_id": "64...", "name": "Kitchen" },
    "description": "1.7L stainless steel",
    "countInStock": 25
  }
}
```

---

## Database & seeding

- Models: Product, User, Order, Category
- Seed script (example): `backend/src/seed/seedProducts.js`
- Run seeder:
```powershell
cd backend
$env:NODE_ENV='development'
node src/seed/seedProducts.js
```

If you get duplicate-key errors like `E11000 duplicate key ... id: null`:
- Either drop the unique index on the custom `id` field:
  ```js
  use ecommerce
  db.products.dropIndex("id_1")
  ```
- Or ensure every product has a unique `id` before re-creating an index, or remove the custom `id` and use MongoDB `_id` instead.

---

## Images

Recommended: copy predefined product images to backend static folder:
- `backend/public/images/*`

Serve in Express:
```js
app.use('/images', express.static(path.join(process.cwd(), 'public', 'images')));
```

Store `productImage` in DB as `/images/name.jpg` or full URL. Frontend should build image src as:
```
${import.meta.env.VITE_API_URL}${product.productImage}
```
or use full URL returned by backend.

---

## Frontend guidance

- Use `product._id` for product links and routes.
- Ensure `VITE_API_URL` is set correctly (frontend must fetch backend JSON, not frontend HTML).
- Handle both response shapes: array (`data: [...]`) and single object (`data: {...}`).
- Example fetch:
```js
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const res = await fetch(`${API}/api/v1/products/category/${encodeURIComponent(category)}`);
const json = await res.json();
const products = json.data || json.products || [];
```

---

## Common troubleshooting

- Unexpected token '<' when parsing JSON:
  - Request is returning HTML (frontend index.html). Fix `VITE_API_URL` or backend port and ensure backend is running.
- `req.body` undefined:
  - Ensure `app.use(express.json())` in backend and `Content-Type: application/json` in POST requests.
- CORS errors:
  - Enable CORS on backend:
    ```js
    app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
    ```
- Route collisions:
  - Place specific routes (`/category/:name`) before generic param routes (`/:id`).
- Product images not found:
  - Verify file exists in `backend/public/images` and `productImage` paths match.

---

## Useful commands

Backend:
```powershell
cd backend
npm install
npm run dev
```

Frontend:
```powershell
cd frontend
npm install
npm run dev
```
