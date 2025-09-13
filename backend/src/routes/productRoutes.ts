import { Router } from 'express';
import productController from '../controllers/productController';

const router = Router();

router.get('/', (req, res) => productController.getProducts(req, res));
router.get('/:id', (req, res) => productController.getProductById(req, res));
router.post('/', (req, res) => productController.addProduct(req, res));
router.put('/:id', (req, res) => productController.editProduct(req, res));
router.delete('/:id', (req, res) => productController.deleteProduct(req, res));

export default router;
