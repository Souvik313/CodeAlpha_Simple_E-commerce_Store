import { addToCart , getCartItems , removeFromCart} from "../controllers/cart.controller.js";
import {Router} from 'express';
import { authorize } from "../middleware/auth.middleware.js";

const cartRouter = Router();

cartRouter.post("/add" , authorize , addToCart);

cartRouter.get("/" , authorize , getCartItems);

cartRouter.patch("/remove" , authorize, removeFromCart);

export default cartRouter;