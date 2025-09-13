# Online Portal for Agri-Business

## Overview
The Online Portal for Agri-Business is a full-stack application designed to connect farmers directly with consumers. This platform allows users to browse products, manage their shopping cart, and facilitate transactions, promoting local agriculture and providing fresh produce to consumers.

## Project Structure
The project is divided into two main parts: the backend and the frontend.

### Backend
- **Technologies Used**: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- **Directory**: `backend/`
  - `src/`
    - `controllers/`: Contains the logic for handling requests and responses.
      - `authController.ts`: User authentication and registration.
      - `productController.ts`: Product management (CRUD operations).
      - `cartController.ts`: Shopping cart management.
    - `models/`: Mongoose schemas for data modeling.
      - `User.ts`: User schema for farmers and consumers.
      - `Product.ts`: Product schema for items listed by farmers.
      - `Cart.ts`: Cart schema for managing user shopping carts.
    - `routes/`: Defines API endpoints.
      - `authRoutes.ts`: Routes for authentication.
      - `productRoutes.ts`: Routes for product management.
      - `cartRoutes.ts`: Routes for cart management.
    - `types/`: TypeScript interfaces for data structures.
      - `index.ts`: Interfaces for User, Product, and Cart.
    - `app.ts`: Entry point of the application, initializes the server and middleware.
  - `package.json`: Lists dependencies and scripts for the backend.
  - `tsconfig.json`: TypeScript configuration for the backend.
  - `README.md`: Documentation for the backend.

### Frontend
- **Technologies Used**: React, TypeScript, React Router, Tailwind CSS
- **Directory**: `frontend/`
  - `src/`
    - `components/`: Contains React components for the application.
      - `Login.tsx`: Component for user login.
      - `Register.tsx`: Component for user registration.
      - `ProductList.tsx`: Component for displaying products.
      - `Cart.tsx`: Component for managing the shopping cart.
    - `App.tsx`: Main component that sets up routing.
    - `index.tsx`: Entry point for the React application.
    - `types/`: TypeScript interfaces for data structures.
      - `index.ts`: Interfaces for User, Product, and Cart.
  - `package.json`: Lists dependencies and scripts for the frontend.
  - `tsconfig.json`: TypeScript configuration for the frontend.
  - `README.md`: Documentation for the frontend.

## Features
- User authentication (registration and login).
- Product listing with details.
- Shopping cart functionality.
- Responsive design for mobile and desktop users.

## Setup Instructions
1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd online-portal-for-agri-business
   ```

2. **Backend Setup**:
   - Navigate to the backend directory:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Start the backend server:
     ```
     npm start
     ```

3. **Frontend Setup**:
   - Open a new terminal and navigate to the frontend directory:
     ```
     cd frontend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Start the frontend application:
     ```
     npm start
     ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.