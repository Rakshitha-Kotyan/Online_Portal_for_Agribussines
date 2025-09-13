export interface User {
    id: string;
    role: 'farmer' | 'consumer';
    name: string;
    email: string;
    password: string; // hashed password
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    farmerId: string; // reference to User
}

export interface Cart {
    userId: string; // reference to User
    products: Array<{
        productId: string; // reference to Product
        quantity: number;
    }>;
}