import { Router } from 'express';
import { CartController } from '../controllers/cartController';
import Cart from '../models/Cart'; // Replace with your actual Cart model import

const router = Router();
const cartController = new CartController(Cart);

router.post('/add', (req, res) => cartController.addItem(req, res));
router.post('/remove', (req, res) => cartController.removeItem(req, res));
router.get('/:userId', (req, res) => cartController.getCart(req, res));

export default router;