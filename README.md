# BetaCare Pharmacy

A modern full-stack pharmacy platform that combines a healthcare landing page, product storefront, customer portal, and pharmacy administration dashboard.

BetaCare is designed to help community pharmacies establish a professional digital presence while simplifying product discovery, order management, and customer engagement through a streamlined WhatsApp-based ordering workflow.

---

## Vision

Many independent pharmacies need an online storefront but are unable to justify the complexity of traditional e-commerce platforms.

BetaCare bridges that gap by providing:

* A professional pharmacy website
* Product catalog management
* Customer accounts
* Product reviews
* Persistent shopping carts
* Pharmacy administration tools
* WhatsApp-powered checkout

The platform is designed to be simple enough for local pharmacies while remaining scalable enough to evolve into a complete healthcare commerce solution.

---

## Key Features

### Public Website

Visitors can:

* Browse pharmacy products
* Search products
* Filter by category
* View product details
* Read customer reviews
* Learn about pharmacy services
* Contact the pharmacy directly
* Initiate orders via WhatsApp

---

### Customer Portal

Registered users can:

* Create accounts
* Log in securely
* Save products to cart
* Maintain cart across devices
* Submit product reviews
* Manage profile information
* View order history (future)
* Save favorite products (future)

---

### Shopping Experience

Customers can:

* Add products to cart
* Modify cart quantities
* Remove products
* View order summaries
* Submit orders through WhatsApp

Checkout generates a structured order message containing:

* Customer information
* Selected products
* Quantities
* Total amount
* Delivery notes

which is automatically sent to the pharmacy's WhatsApp number.

---

### Admin Dashboard

Administrators can:

* Securely log in
* Add products
* Edit products
* Delete products
* Upload product images
* Manage categories
* Monitor inventory
* Review customer feedback
* Manage product visibility

Future dashboard functionality:

* Analytics
* Order management
* Inventory alerts
* Customer management
* Sales reporting

---

## Technology Stack

### Frontend

* React
* TypeScript
* Vite
* React Router

### Styling

* Tailwind CSS
* Radix UI
* Lucide Icons
* Motion

### State Management

* Zustand

Used for:

* Shopping cart
* Authentication state
* UI state management

---

### Server State Management

* TanStack Query

Used for:

* Product fetching
* Product search
* Category filtering
* Review retrieval
* Cache management

---

### Forms & Validation

* React Hook Form
* Zod

Used for:

* Authentication
* Reviews
* Product creation
* Checkout forms

---

### Backend

Planned:

* Supabase

Features:

* PostgreSQL Database
* Authentication
* Storage
* Row-Level Security
* Realtime Updates

---

## Planned Architecture

```text
Frontend (React)

├── Landing Page
├── Storefront
├── Customer Portal
├── Admin Dashboard
│
▼

TanStack Query
│
▼

Supabase Backend

├── Authentication
├── Products
├── Categories
├── Reviews
├── User Profiles
├── Shopping Carts
└── Storage
```

---

## Database Design

### Users

```text
users
├── id
├── email
├── full_name
├── role
└── created_at
```

### Products

```text
products
├── id
├── name
├── description
├── price
├── image_url
├── stock_quantity
├── category_id
└── created_at
```

### Categories

```text
categories
├── id
└── name
```

### Reviews

```text
reviews
├── id
├── user_id
├── product_id
├── rating
├── comment
└── created_at
```

### Shopping Carts

```text
carts
├── id
├── user_id
└── updated_at
```

### Cart Items

```text
cart_items
├── id
├── cart_id
├── product_id
└── quantity
```

---

## Authentication & Authorization

### Customer Access

Authenticated users can:

* Submit reviews
* Save carts
* Access account features

### Administrator Access

Administrators can:

* Manage products
* Manage categories
* Access dashboard
* Manage inventory

Authorization will be enforced using:

* Supabase Auth
* Protected Routes
* Role-Based Access Control (RBAC)

---

## Project Structure

```text
src/

├── app/
│   ├── components/
│   ├── pages/
│   ├── routes/
│   ├── hooks/
│   ├── stores/
│   ├── services/
│   ├── lib/
│   ├── types/
│   └── schemas/
│
├── assets/
├── styles/
└── main.tsx
```

---

## Development Roadmap

### Phase 1

Foundation

* Landing page
* Product catalog
* Product details
* Responsive design

### Phase 2

State Management

* Zustand integration
* Shopping cart functionality
* Cart persistence

### Phase 3

Data Layer

* TanStack Query integration
* Product retrieval
* Search
* Category filtering

### Phase 4

Backend Integration

* Supabase setup
* Product database
* Category database

### Phase 5

Authentication

* User registration
* Login
* Protected routes

### Phase 6

Reviews

* Product reviews
* Ratings
* User review history

### Phase 7

Admin Dashboard

* Product CRUD
* Category CRUD
* Inventory management

### Phase 8

Production Readiness

* SEO optimization
* Performance optimization
* Accessibility improvements
* Analytics
* Deployment

---

## Learning Goals

This project serves as a practical implementation of modern frontend and full-stack development concepts.

Key technologies being explored include:

* React Architecture
* TypeScript
* Zustand
* TanStack Query
* React Hook Form
* Zod
* Supabase
* Authentication & Authorization
* Database Design
* Full-Stack Application Development

---

## Future Enhancements

Potential future additions include:

* Prescription upload
* Online payments
* Order tracking
* Email notifications
* Delivery management
* Loyalty programs
* AI-powered product recommendations
* Medication reminders
* Multi-pharmacy support

---

## Disclaimer

This project is intended for educational, portfolio, and demonstration purposes.

Any real-world deployment involving medications or healthcare data should comply with applicable pharmacy regulations, healthcare standards, and data protection laws.

---

## Author

Gideon Anosike

FullStack Developer | Pharmacy Professional

Building technology solutions at the intersection of healthcare and software engineering.
