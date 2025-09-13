# Online Portal for Agri-Business Backend

## Overview
The Online Portal for Agri-Business is a full-stack application that connects farmers directly with consumers. The backend is built using Node.js, Express, and MongoDB, providing a RESTful API for user authentication, product management, and shopping cart functionalities.

## Features
- User registration and login with JWT authentication
- Product management (CRUD operations) for farmers
- Shopping cart management for consumers
- Secure password storage using bcrypt
- TypeScript for type safety and better development experience

## Project Structure
```
backend
├── src
│   ├── controllers
│   │   ├── authController.ts
│   │   ├── productController.ts
│   │   └── cartController.ts
│   ├── models
│   │   ├── User.ts
│   │   ├── Product.ts
│   │   └── Cart.ts
│   ├── routes
│   │   ├── authRoutes.ts
│   │   ├── productRoutes.ts
│   │   └── cartRoutes.ts
│   ├── types
│   │   └── index.ts
│   └── app.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/online-portal-for-agri-business.git
   ```
2. Navigate to the backend directory:
   ```
   cd online-portal-for-agri-business/backend
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Set up your MongoDB database and update the connection string in `src/app.ts`.
5. Start the server:
   ```
   npm run start
   ```

## API Endpoints
- **Authentication**
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login an existing user

- **Products**
  - `GET /api/products` - Retrieve all products
  - `POST /api/products` - Add a new product
  - `PUT /api/products/:id` - Update a product
  - `DELETE /api/products/:id` - Delete a product

- **Cart**
  - `GET /api/cart` - Retrieve user's cart
  - `POST /api/cart` - Add item to cart
  - `DELETE /api/cart/:id` - Remove item from cart

## Technologies Used
- Node.js
- Express
- MongoDB
- Mongoose
- TypeScript
- JWT
- Bcrypt

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License
This project is licensed under the MIT License.