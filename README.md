# SPAR Franchise Grocery App

A full-stack grocery application (React frontend + Express backend + MongoDB) for SPAR franchise (France) with role-based access control.

## Features
- User auth: login/register with role selection (admin/customer)
- Admin-only: add products (with image , price, stock)
- Products list with filters and image cards
- Add to cart with quantity selection
- Checkout and orders tracking
- Protected routes via role-based `Navigate` redirects
- Responsive layout with fixed navbar and card UI

## Tech stack
- Frontend: React, React Router, React Context, React Toastify
- Backend: Node.js, Express, MongoDB/Mongoose
- HTTP client: Axios

## Setup
### 1. Clone and install
```bash
git clone <repo-url>
cd "C:\Users\raben\Desktop\Interview Task"
# Backend
cd Backend
npm install

# Frontend
cd ../Frontend
npm install
```

### 2. Start services
Backend:
```bash
cd Backend
node server.js
```
Frontend:
```bash
cd Frontend
npm start
```

### 3. Access app
- Open `http://localhost:3000`
- Register or login
- Admin role user can access `/admin-add-product`

## Usage steps
1. Go to Login/Register (without navbar for clean auth flow)
2. Register new account (user/admin). On success, auto-redirects to `/home`.
3. For admin: click Add Product in navbar -> Fill name/category/price/stock/image -> Add.
4. For any user: on home, filter products, choose quantity, click Add to Cart.
5. View cart, checkout with address details.
6. Admin only: view orders at /orders.

## Notes
- Cart is context-based and persists only in-memory (refresh clears cart), user auth is stored in `localStorage`.
- `SPAR Franchise (France)` naming is now branded in UI.

## Missing production refinements
- Image upload endpoint is now supported by Admin Add Product (PNG/JPG).  
- JWT server tokens (now sample token from login response)
- Improved accessibility semantics and unit tests
