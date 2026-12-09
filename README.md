# Liora Bakehouse — Courtyard Cafe & Artisan Bakery Platform

> A full-stack modern cafe, bakery storefront, **QR table-ordering system**, and role-based **Admin CMS** built with **Laravel 13**, **Inertia 3**, **React 19**, **Tailwind CSS 4**, **TypeScript**, and **Laravel Fortify**.

[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia 3](https://img.shields.io/badge/Inertia-3-9553E9?style=flat-square)](https://inertiajs.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## Screenshots

### Storefront Hero (Desktop Screen)
![Liora Bakehouse Hero Screen](docs/screenshots/home-screen.png)

### Product Catalog & Filtering (Desktop Screen)
![Liora Bakehouse Catalog Screen](docs/screenshots/catalog-screen.png)

### Admin Dashboard (`/admin`)
![Liora Bakehouse Admin Dashboard](docs/screenshots/admin-dashboard.png)

### Full-Page Previews

<details>
<summary><strong>Click to view full-page Home, Catalog, Product Detail & Collections screenshots</strong></summary>

#### Full Home Page (with QR Table Grid)
![Liora Bakehouse Full Home](docs/screenshots/home-full.png)

#### Full Menu & Catalog (22 Bakes)
![Liora Bakehouse Full Catalog](docs/screenshots/catalog-full.png)

#### Product Detail Page (`/product/berry-lattice-pie`)
![Liora Bakehouse Product Detail](docs/screenshots/product-detail.png)

#### Curated Collections (`/collections`)
![Liora Bakehouse Collections](docs/screenshots/collections-full.png)

</details>

---

## Key Features

- **Courtyard QR Table Ordering (`/t/{table}`):** Each table opens a dedicated menu flow so guests can browse, build a table tray, and send orders directly to the kitchen.
- **Full E-Commerce Storefront:**
  - Category-grouped menu (Bread, Pastry, Cakes, Cookies, Coffee, Boxes)
  - Search, category/maker filters, price range (`Min ₹` / `Max ₹`), and in-stock toggle
  - Product detail gallery, stock status, customer reviews, and related recommendations
  - Shopping bag, coupon codes, checkout, signed order confirmation, and customer wishlist/orders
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
> *(If using custom local PHP configs, ensure `PHP_INI_SCAN_DIR="${PHP_INI_SCAN_DIR:-}:$HOME/.config/php/conf.d"` is exported.)*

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
└── docs/screenshots/       # Real rendered storefront & admin previews
```

---

## License

Open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
