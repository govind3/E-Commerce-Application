# E-Commerce Application

A simple E-Commerce web application built using React.js, JavaScript, Tailwind CSS, Formik, and Yup.

---

# Features

- Product Listing
- Product Details Page
- Add Product
- Edit Product
- Delete Product
- Add To Cart
- Update Cart Quantity
- Remove From Cart
- Coupon Code System
- Checkout Page
- Login & Signup
- Protected Routes
- Form Validation
- Responsive Design

---

# Tech Stack

- React.js
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Formik
- Yup
- Context API
- LocalStorage

## Setup instructions

### 1. Clone the repository

git clone https://github.com/govind3/E-Commerce-Application.git

### 2. Go to project folder

cd E-Commerce-Application

### 3. Install dependencies

npm install

### 4. Start development server

npm run dev

### Live Demo

https://product-site-assignment.netlify.app/

## Design decisions

- Used React.js functional components with Hooks for better readability and modern development practices.
- Used Context API for global state management like authentication and cart handling.
- Used useReducer for complex cart operations such as add, remove, and quantity update.
- Used Formik and Yup for form handling and validation.
- Used Tailwind CSS for responsive and fast UI development.
- Used React Router DOM for navigation and protected routes.
- Implemented a fake login system using localStorage and mock JWT token because no real authentication backend API was provided.
- Used Axios for API integration and request handling.
- Used localStorage to persist authentication and product/cart data.
- Added reusable components to keep the project scalable and maintainable.
- Implemented responsive design for mobile, tablet, and desktop screens.
- Used FakeStoreAPI for product data and simulated persistent CRUD using localStorage.
