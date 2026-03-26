# LuxeGems - Luxury Jewelry E-Commerce Application

A full-stack e-commerce web application for a luxury jewelry store, built with **Node.js**, **Express.js**, **MongoDB**, and **EJS** templating. Features real-time PayPal Sandbox payment integration, user authentication, product management, and a premium dark-themed UI.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Pages](#pages)
- [Installation & Setup](#installation--setup)
- [Docker Setup](#docker-setup)
- [PayPal Integration](#paypal-integration)
- [Screenshots](#screenshots)

---

## Features

- **Landing Page** — Brand showcase with featured products and category browsing
- **Product Listing** — Browse all jewelry with category filtering (Rings, Necklaces, Earrings, Bracelets, Pendants)
- **Product Details** — Detailed product view with image, description, price, and quantity selector
- **Search** — Search products by name or category
- **Add Product** — Admin-like form to add new jewelry products to the store
- **Shopping Cart** — Client-side cart with add/remove/quantity controls (localStorage)
- **PayPal Checkout** — Sandbox PayPal payment integration for secure transactions
- **Order History** — View all past orders with status, items, and totals
- **User Authentication** — Register and login with session-based authentication
- **Responsive Design** — Fully responsive across desktop, tablet, and mobile
- **Payment Status Pages** — Dedicated success and failure pages after payment

---

## Tech Stack

| Layer        | Technology                       |
|-------------|----------------------------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+), EJS |
| **Backend**  | Node.js, Express.js              |
| **Database** | MongoDB (Mongoose ODM)           |
| **Payment**  | PayPal Sandbox SDK               |
| **Auth**     | bcryptjs, express-session, JWT   |
| **Docker**   | Docker, Docker Compose           |

---

## Project Structure

```
LuxeGems/
├── docker-compose.yml           # Docker orchestration
├── .gitignore                   # Git ignore rules
├── README.md                    # This file
│
└── server/                      # Backend application
    ├── Dockerfile               # Server container config
    ├── package.json             # Dependencies
    ├── server.js                # Express app entry point
    ├── seed.js                  # Database seeder (12 products)
    ├── .env                     # Environment variables
    │
    ├── config/
    │   └── db.js                # MongoDB connection
    │
    ├── models/
    │   ├── Product.js           # Product schema
    │   ├── User.js              # User schema (with bcrypt)
    │   └── Order.js             # Order schema
    │
    ├── controllers/
    │   ├── productController.js # Product CRUD logic
    │   ├── userController.js    # Auth logic (login/register)
    │   └── orderController.js   # Order management
    │
    ├── middleware/
    │   └── auth.js              # JWT authentication middleware
    │
    ├── routes/
    │   ├── productRoutes.js     # /api/products endpoints
    │   ├── userRoutes.js        # /api/users endpoints
    │   ├── orderRoutes.js       # /api/orders endpoints
    │   ├── paypalRoutes.js      # /api/paypal config endpoint
    │   └── viewRoutes.js        # Page rendering routes
    │
    ├── views/                   # EJS templates
    │   ├── landing.ejs          # Home page
    │   ├── products.ejs         # Product listing
    │   ├── product-detail.ejs   # Single product view
    │   ├── add-product.ejs      # Add new product form
    │   ├── search.ejs           # Search results
    │   ├── cart.ejs             # Shopping cart
    │   ├── checkout.ejs         # PayPal checkout
    │   ├── orders.ejs           # Order history
    │   ├── login.ejs            # Login page
    │   ├── register.ejs         # Registration page
    │   ├── payment-success.ejs  # Payment success
    │   ├── payment-failed.ejs   # Payment failure
    │   ├── 404.ejs              # Not found page
    │   ├── error.ejs            # Error page
    │   └── partials/
    │       ├── header.ejs       # HTML head & meta
    │       ├── navbar.ejs       # Navigation bar
    │       └── footer.ejs       # Footer & scripts
    │
    └── public/                  # Static assets
        ├── css/
        │   └── style.css        # Main stylesheet
        └── js/
            └── main.js          # Client-side JavaScript
```

---

## Database Schema

### Products Collection

| Field       | Type     | Required | Description                    |
|-------------|----------|----------|--------------------------------|
| name        | String   | Yes      | Product name                   |
| price       | Number   | Yes      | Price in USD                   |
| category    | String   | Yes      | Rings/Necklaces/Earrings/Bracelets/Pendants |
| image       | String   | Yes      | Image URL                      |
| description | String   | Yes      | Product description            |
| inStock     | Boolean  | No       | Availability (default: true)   |
| timestamps  | Date     | Auto     | createdAt, updatedAt           |

### Users Collection

| Field     | Type     | Required | Description                    |
|-----------|----------|----------|--------------------------------|
| name      | String   | Yes      | User's full name               |
| email     | String   | Yes      | Unique email address           |
| password  | String   | Yes      | Hashed password (bcrypt)       |
| timestamps| Date     | Auto     | createdAt, updatedAt           |

### Orders Collection

| Field         | Type       | Required | Description                    |
|---------------|------------|----------|--------------------------------|
| userId        | ObjectId   | Yes      | Reference to Users collection  |
| products      | Array      | Yes      | Array of ordered products      |
| totalPrice    | Number     | Yes      | Total order amount             |
| status        | String     | No       | Pending/Completed/Failed       |
| paypalOrderId | String     | No       | PayPal transaction ID          |
| paypalPayerId | String     | No       | PayPal payer ID                |
| timestamps    | Date       | Auto     | createdAt, updatedAt           |

---

## API Endpoints

### Products API

| Method | Endpoint             | Description             | Auth |
|--------|----------------------|-------------------------|------|
| GET    | `/api/products`      | Get all products        | No   |
| GET    | `/api/products/:id`  | Get product by ID       | No   |
| POST   | `/api/products`      | Create new product      | No   |
| PUT    | `/api/products/:id`  | Update product          | No   |
| DELETE | `/api/products/:id`  | Delete product          | No   |

**Query Parameters for GET /api/products:**
- `search` — Search by name or category
- `category` — Filter by category

### Users API

| Method | Endpoint              | Description          | Auth |
|--------|-----------------------|----------------------|------|
| POST   | `/api/users/register` | Register new user    | No   |
| POST   | `/api/users/login`    | Login user           | No   |
| GET    | `/api/users/profile`  | Get user profile     | Yes  |

### Orders API

| Method | Endpoint           | Description             | Auth |
|--------|--------------------|-------------------------|------|
| POST   | `/api/orders`      | Create new order        | Yes  |
| GET    | `/api/orders`      | Get user's orders       | Yes  |
| GET    | `/api/orders/:id`  | Get order by ID         | Yes  |

### PayPal API

| Method | Endpoint            | Description              | Auth |
|--------|---------------------|--------------------------|------|
| GET    | `/api/paypal/config`| Get PayPal client ID     | No   |

---

## Pages

| Page              | Route                | Description                           |
|-------------------|----------------------|---------------------------------------|
| Landing Page      | `/`                  | Homepage with hero, categories, featured products |
| Product Listing   | `/products`          | All products with search & filter     |
| Product Details   | `/products/:id`      | Single product with full details      |
| Add Product       | `/add-product`       | Form to add new product (auth required) |
| Search Results    | `/search?q=...`      | Search results page                   |
| Shopping Cart     | `/cart`              | Cart with items & summary             |
| Checkout          | `/checkout`          | PayPal payment checkout               |
| Order History     | `/orders`            | Past orders list (auth required)      |
| Login             | `/login`             | User login form                       |
| Register          | `/register`          | User registration form                |
| Payment Success   | `/payment-success`   | Successful payment confirmation       |
| Payment Failed    | `/payment-failed`    | Failed payment notification           |

---

## Installation & Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MongoDB** (local or Atlas cloud)
- **Git**

### Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd LuxeGems
   ```

2. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment:**
   - Edit `server/.env` with your MongoDB URI, JWT secret, and PayPal credentials

4. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```

6. **Access the application:**
   - Open `http://localhost:5000` in your browser

---

## Docker Setup

### Prerequisites

- **Docker** and **Docker Compose** installed

### Build and Run

```bash
# From the project root directory
docker-compose up --build
```

This will start:
- **MongoDB** container on port `27017`
- **Server** container on port `5000`

### Stop Containers

```bash
docker-compose down
```

### Remove volumes (clean database)

```bash
docker-compose down -v
```

---

## PayPal Integration

This application uses **PayPal Sandbox** for payment processing.

### How it works:

1. User adds items to cart and proceeds to checkout
2. PayPal SDK loads and renders payment buttons
3. User clicks "Pay with PayPal" and logs in to PayPal Sandbox
4. PayPal processes the payment in sandbox mode
5. On success: Order is saved to database, cart is cleared, user is redirected to success page
6. On failure: User is redirected to the failure page with retry options

### Testing Payments:

- Use PayPal Sandbox buyer test accounts to simulate purchases
- No real money is transferred during sandbox transactions
- All transactions can be verified in the PayPal Sandbox dashboard

---

## Environment Variables

| Variable         | Description                    |
|------------------|--------------------------------|
| `PORT`           | Server port (default: 5000)    |
| `MONGODB_URI`    | MongoDB connection string      |
| `JWT_SECRET`     | Secret key for JWT tokens      |
| `PAYPAL_CLIENT_ID` | PayPal Sandbox Client ID     |
| `PAYPAL_SECRET`  | PayPal Sandbox Secret Key      |

---

## License

This project is developed as part of an academic web development module assessment.
