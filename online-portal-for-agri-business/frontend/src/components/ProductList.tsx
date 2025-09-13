import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductList: React.FC = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setProducts(response.data);
            } catch (err) {
                setError('Failed to fetch products');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const addToCart = (productId: string) => {
        // Logic to add product to cart
        console.log(`Product ${productId} added to cart`);
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="product-list">
            {products.map((product: any) => (
                <div key={product._id} className="product-item">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                    <img src={product.imageUrl} alt={product.name} />
                    <button onClick={() => addToCart(product._id)}>Add to Cart</button>
                </div>
            ))}
        </div>
    );
};

export default ProductList;