import express from 'express';
import {PORT} from './config/env.js';
import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.routes.js';
import productRouter from './routes/product.route.js';
import categoryRouter from './routes/category.route.js';
import cartRouter from './routes/cart.route.js';
import orderRouter from './routes/order.route.js'
import connectToDatabase from './database/mongodb.js';
import {authorize} from './middleware/auth.middleware.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use('/images', express.static(path.join(process.cwd(), 'public', 'images')));

app.use('/api/v1/auth' , authRouter);
app.use('/api/v1/users' , userRouter);
app.use('/api/v1/products' , productRouter);
app.use("/api/v1/category" , categoryRouter);
app.use("/api/v1/cart" , cartRouter);
app.use("/api/v1/order" , orderRouter);

app.use(authorize);

app.get('/' , (req, res) => {
    res.send("Welcome to the ecommerce api");
})

app.listen(PORT, async () =>{
    console.log(`Listening to server on http://localhost:${PORT}`);

    await connectToDatabase();
});

export default app;

