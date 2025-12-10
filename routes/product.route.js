import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/product.model.js';
import { authorize } from '../middleware/auth.middleware.js';
import { getAllProducts, getProductById,getProductByCategory ,getProductByName , createNewProduct} from '../controllers/product.controller.js';
const productRouter = express.Router();

// Create new products
productRouter.post("/" , authorize , createNewProduct);
// Get all products
productRouter.get('/' , getAllProducts);

productRouter.get('/id/:id' , getProductById);

productRouter.get('/name/:name' , getProductByName);

productRouter.get('/category/:categoryName' , getProductByCategory);

export default productRouter;