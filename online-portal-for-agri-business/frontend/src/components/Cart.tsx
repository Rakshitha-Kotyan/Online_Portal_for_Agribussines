import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
    const [cartItems, setCartItems] = useState<any[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        // Fetch cart items from the backend
        const fetchCartItems = async () => {
            const response = await fetch('/api/cart'); // Adjust the endpoint as necessary
            const data = await response.json();
            setCartItems(data.items);
            calculateTotal(data.items);
        };

        fetchCartItems();
    }, []);

    const calculateTotal = (items: any[]) => {
        const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
        setTotal(totalAmount);
    };

    const handleRemoveItem = async (itemId: string) => {
        await fetch(`/api/cart/remove/${itemId}`, { method: 'DELETE' });
        setCartItems(cartItems.filter(item => item.id !== itemId));
        calculateTotal(cartItems.filter(item => item.id !== itemId));
    };

    const handleCheckout = () => {
        // Implement checkout logic
        alert('Proceeding to checkout...');
    };

    return (
        <div className="cart-container">
            <h2>Your Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/products">Browse Products</Link></p>
            ) : (
                <div>
                    <ul>
                        {cartItems.map(item => (
                            <li key={item.id}>
                                <span>{item.name} - ${item.price} x {item.quantity}</span>
                                <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                    <h3>Total: ${total}</h3>
                    <button onClick={handleCheckout}>Checkout</button>
                </div>
            )}
        </div>
    );
};

export default Cart;