import {Router} from 'express';
import { placeOrder, cancelOrder , getAllOrders,getOrder, updateOrder } from '../controllers/order.controller.js';
import { authorize } from '../middleware/auth.middleware.js';
const orderRouter = Router();

orderRouter.post("/place" , authorize , placeOrder);

orderRouter.get("/orders" , authorize , getAllOrders);

orderRouter.delete("/delete/:id" , authorize, cancelOrder);

orderRouter.patch("/update/:id" , authorize , updateOrder);

orderRouter.get("/:id" , authorize , getOrder);

export default orderRouter;