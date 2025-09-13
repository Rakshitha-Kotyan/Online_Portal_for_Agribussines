export class CartController {
    private cartModel: any; // Replace with actual Cart model import

    constructor(cartModel: any) {
        this.cartModel = cartModel;
    }

    public async addItem(req: any, res: any) {
        try {
            const { userId, productId, quantity } = req.body;
            const cart = await this.cartModel.findOne({ user: userId });

            if (cart) {
                const itemIndex = cart.items.findIndex((item: any) => item.product.toString() === productId);
                if (itemIndex > -1) {
                    cart.items[itemIndex].quantity += quantity;
                } else {
                    cart.items.push({ product: productId, quantity });
                }
                await cart.save();
            } else {
                const newCart = new this.cartModel({
                    user: userId,
                    items: [{ product: productId, quantity }]
                });
                await newCart.save();
            }

            res.status(200).json({ message: 'Item added to cart successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error adding item to cart', error });
        }
    }

    public async removeItem(req: any, res: any) {
        try {
            const { userId, productId } = req.body;
            const cart = await this.cartModel.findOne({ user: userId });

            if (cart) {
                cart.items = cart.items.filter((item: any) => item.product.toString() !== productId);
                await cart.save();
                res.status(200).json({ message: 'Item removed from cart successfully' });
            } else {
                res.status(404).json({ message: 'Cart not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error removing item from cart', error });
        }
    }

    public async getCart(req: any, res: any) {
        try {
            const { userId } = req.params;
            const cart = await this.cartModel.findOne({ user: userId }).populate('items.product');

            if (cart) {
                res.status(200).json(cart);
            } else {
                res.status(404).json({ message: 'Cart not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching cart', error });
        }
    }
}