import express from 'express';
import { getAllProducts, postProducts } from '../controller/productController.js';

const productRouter = express.Router();

productRouter.get("/", getAllProducts)
productRouter.post("/checkouts", postProducts)

export default productRouter;