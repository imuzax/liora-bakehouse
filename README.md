# Liora Bakehouse — Courtyard Cafe & Artisan Bakery Platform

> A full-stack modern cafe, artisan bakery storefront, **QR table-ordering system**, and role-based **Admin CMS** built with **Laravel 13**, **Inertia 3**, **React 19**, **Tailwind CSS 4**, **TypeScript**, and **Laravel Fortify**.

[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia 3](https://img.shields.io/badge/Inertia-3-9553E9?style=flat-square)](https://inertiajs.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## Page-by-Page Visual Walkthrough (Full Page + Screen Size)

Every page below shows the **Full-Page Capture** first (complete vertical scroll from header to footer), followed by the **Desktop Screen-Size Capture (`1440×900`)**.

### 1. Storefront Home (`/`)
Editorial cafe hero with bakehouse hours, category shortcuts, freshly baked menu sections (Bread, Pastry, Cakes, Cookies, Coffee, Boxes), and the interactive **24-table QR code grid** so dine-in guests can jump straight into their table session.

**Full Page (`1440×5787`):**
![Liora Bakehouse Home Full Page](docs/screenshots/home-full.png)

**Screen Size (`1440×900`):**
![Liora Bakehouse Home Screen Size](docs/screenshots/home-screen.png)

---

### 2. Menu & Product Catalog (`/products`)
Filterable catalog of all 22 bakes with live keyword search, counter/category dropdown, maker/brand selector, sort order, `Min ₹` / `Max ₹` price bounds, and an `In stock only` toggle.

**Full Page (`1440×4205`):**
![Liora Bakehouse Catalog Full Page](docs/screenshots/catalog-full.png)

**Screen Size (`1440×900`):**
![Liora Bakehouse Catalog Screen Size](docs/screenshots/catalog-screen.png)

---

### 3. Product Detail Page (`/product/berry-lattice-pie`)
Multi-image gallery with lightbox view, quantity selector, table-order CTA, SKU & stock counter, dietary/sale policy card, customer review submission form, and related recommendations.

**Full Page (`1440×3965`):**
![Liora Bakehouse Product Detail Full Page](docs/screenshots/product-detail.png)

**Screen Size (`1440×900`):**
![Liora Bakehouse Product Detail Screen Size](docs/screenshots/product-detail-screen.png)

---

### 4. Curated Collections (`/collections`)
Themed bakehouse rooms (*The bread shelf*, *The pastry case*, *The cake table*, *Coffee hour*) with editorial photography linking into filtered product groups.

**Full Page (`1440×1950`):**
![Liora Bakehouse Collections Full Page](docs/screenshots/collections-full.png)

**Screen Size (`1440×900`):**
![Liora Bakehouse Collections Screen Size](docs/screenshots/collections-screen.png)

---

### 5. Admin Dashboard (`/admin`)
Role-protected operations view displaying revenue, order volume, pending queue, customer count, recent orders, low-stock alerts, and quick navigation across all CMS modules.

**Screen Size (`1440×900`):**
![Liora Bakehouse Admin Dashboard](docs/screenshots/admin-dashboard.png)

---

### 6. Admin Product Management (`/admin/products`)
Manage product pricing, variants, stock levels, categories, and visibility from one clean data table.

**Full Page (`1440×1171`):**
![Liora Bakehouse Admin Products Full Page](docs/screenshots/admin-products-full.png)

**Screen Size (`1440×900`):**
![Liora Bakehouse Admin Products Screen Size](docs/screenshots/admin-products-screen.png)

---

## Key Features

- **Courtyard QR Table Ordering (`/t/{table}`):** Each table opens a dedicated menu flow so guests can browse, build a table tray, and send orders directly to the kitchen.
- **Full E-Commerce Storefront:** Category-grouped menu, search & filtering, product reviews, shopping bag, coupon codes, checkout, signed order confirmation, and customer wishlist/orders.
- **Role-Based Admin Panel (`/admin`):**
  - **Admin & Staff:** Manage products, categories, brands, collections, orders, customers, coupons, reviews, banners, reels, bulk/catering inquiries, contact messages, CMS pages, and homepage layout.
  - **Admin Only:** Site branding/settings and team role management.
- **Security & Auth:** Powered by Laravel Fortify (login, registration, passkeys/2FA scaffolding, security headers middleware, and throttled public forms).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Backend** | PHP 8.3+, Laravel 13, Laravel Fortify, Wayfinder |
| **Frontend** | React 19, TypeScript, Inertia.js v3, Tailwind CSS v4, Radix UI |
| **Database** | MySQL 8+ / MariaDB |
| **Tooling** | Vite, Pest 5, Laravel Pint, Larastan |

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/imuzax/liora-bakehouse.git
cd liora-bakehouse

# 2. Install PHP & Node dependencies
composer install
npm install

# 3. Configure environment
cp .env.example .env
php artisan key:generate
```

Update `.env` with your local MySQL database (`DB_DATABASE=liora_bakehouse`), then run migrations, seeders, and start the dev server:

```bash
# 4. Migrate & seed demo data
php artisan migrate --seed

# 5. Build frontend assets & serve
npm run build
php artisan serve --host=127.0.0.1 --port=8130
```

> **PHP Extensions Required:** `iconv`, `intl`, `bcmath`, `pdo_mysql`.

---

## Demo Credentials & Coupons

| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@liora.test` | `password` |
| **Staff** | `staff@liora.test` | `password` |
| **Customer** | `customer@liora.test` | `password` |

**Demo Coupon Codes:**
- `DAWN10` — 10% off orders over ₹699 (up to ₹400)
- `SUNDAY400` — ₹400 off orders over ₹1,800

---

## Project Structure

```text
├── app/
│   ├── Http/Controllers/
│   │   ├── Admin/          # Dashboard, Products, Catalog, Sales, CMS controllers
│   │   └── Store/          # Home, Catalog, Cart, Checkout, Table QR, Account
│   ├── Models/             # Product, Order, Collection, Coupon, Review, User...
│   └── Enums/
├── database/               # Migrations, factories & full demo seeders
├── resources/js/           # React 19 + Inertia 3 + TypeScript storefront & admin UI
├── routes/
│   ├── store.php           # Public storefront & customer account routes
│   ├── admin.php           # Role-protected /admin routes
│   └── web.php             # Dashboard redirect & route registration
└── docs/screenshots/       # Real full-page & screen-size previews
```

---

## License

Open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
