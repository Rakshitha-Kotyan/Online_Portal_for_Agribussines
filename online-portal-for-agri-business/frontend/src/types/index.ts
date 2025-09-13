export interface User {
    id: string;
    role: 'farmer' | 'consumer';
    name: string;
    email: string;
    password: string; // Note: In practice, do not expose passwords
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    farmerId: string; // Reference to the farmer who created the product
}

export interface Cart {
    userId: string; // Reference to the user
    products: Array<{
        productId: string; // Reference to the product
        quantity: number; // Quantity of the product in the cart
    }>;
}