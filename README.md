# Liora Bakehouse — Courtyard Cafe & Artisan Bakery Platform

> A full-stack modern cafe, artisan bakery storefront, **QR table-ordering system**, and role-based **Admin CMS** built with **Laravel 13**, **Inertia 3**, **React 19**, **Tailwind CSS 4**, **TypeScript**, and **Laravel Fortify**.

[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia 3](https://img.shields.io/badge/Inertia-3-9553E9?style=flat-square)](https://inertiajs.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## Screenshots Showcase

> Click any thumbnail to open the full-resolution `1440px` screenshot.

### 1. Full-Page Previews (All Pages Side by Side)

<table>
  <tr>
    <th align="center">Home (1440×5787)</th>
    <th align="center">Catalog (1440×4205)</th>
    <th align="center">Product Detail (1440×3965)</th>
    <th align="center">Collections (1440×1950)</th>
    <th align="center">Admin Products (1440×1171)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/home-full.png" alt="Liora Home Full Page" width="175" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/catalog-full.png" alt="Liora Catalog Full Page" width="175" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/product-detail.png" alt="Liora Product Detail Full Page" width="175" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/collections-full.png" alt="Liora Collections Full Page" width="175" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/admin-products-full.png" alt="Liora Admin Products Full Page" width="175" /></td>
  </tr>
</table>

### 2. Screen-Size Previews (`1440×900`)

<table>
  <tr>
    <th align="center">Storefront Home (<code>/</code>)</th>
    <th align="center">Catalog &amp; Filters (<code>/products</code>)</th>
    <th align="center">Product Detail (<code>/product/...</code>)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/home-screen.png" alt="Liora Home Screen" width="280" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/catalog-screen.png" alt="Liora Catalog Screen" width="280" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/product-detail-screen.png" alt="Liora Product Detail Screen" width="280" /></td>
  </tr>
  <tr>
    <th align="center">Collections (<code>/collections</code>)</th>
    <th align="center">Admin Dashboard (<code>/admin</code>)</th>
    <th align="center">Admin Products (<code>/admin/products</code>)</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/collections-screen.png" alt="Liora Collections Screen" width="280" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/admin-dashboard.png" alt="Liora Admin Dashboard Screen" width="280" /></td>
    <td align="center" valign="top"><img src="docs/screenshots/admin-products-screen.png" alt="Liora Admin Products Screen" width="280" /></td>
  </tr>
</table>

### Page Breakdown
- **Home (`/`):** Editorial courtyard hero, bakehouse hours, category shortcuts, freshly baked sections (Bread, Pastry, Cakes, Cookies, Coffee, Boxes), and the interactive **24-table QR grid** for dine-in ordering.
- **Catalog (`/products`):** Filterable menu of 22 bakes with search, category/maker selectors, sort order, `Min ₹` / `Max ₹` bounds, and `In stock only` toggle.
- **Product Detail (`/product/{slug}`):** Multi-image gallery with lightbox zoom, quantity selector, table-order CTA, SKU/stock metadata, sale policy card, customer reviews, and related bakes.
- **Collections (`/collections`):** Curated bakehouse rooms (*The bread shelf*, *The pastry case*, *The cake table*, *Coffee hour*).
- **Admin Dashboard & Products (`/admin`, `/admin/products`):** Revenue & order metrics, pending queue, low-stock alerts, and full catalog inventory management.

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
