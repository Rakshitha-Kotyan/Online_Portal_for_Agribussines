# Online Portal for Agri-Business Frontend

This is the frontend part of the "Online Portal for Agri-Business" project, which connects farmers directly with consumers. The application is built using React and TypeScript, providing a user-friendly interface for users to register, log in, browse products, and manage their shopping cart.

## Project Structure

The frontend is structured as follows:

```
frontend
├── src
│   ├── components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── ProductList.tsx
│   │   └── Cart.tsx
│   ├── App.tsx
│   ├── index.tsx
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

To get started with the frontend, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   cd online-portal-for-agri-business/frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

The application will be running on `http://localhost:3000`.

## Features

- User Registration: Farmers and consumers can create accounts.
- User Login: Secure login for users with JWT authentication.
- Product Listing: Browse products available from farmers.
- Shopping Cart: Add products to the cart and manage items.

## Technologies Used

- React
- TypeScript
- React Router
- Tailwind CSS

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.