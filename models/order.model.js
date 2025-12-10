import mongoose from "mongoose";

const orderItemsSchema =  new mongoose.Schema({
    productId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    },
    quantity: {
        type: Number,
        required: true
    }
});

const orderSchema = new mongoose.Schema({
    orderPrice: {
        type: Number,
        required: true
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    orderItems: {
        type: [orderItemsSchema]
    },
    address: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["Order placed" , "Picked" , "Shipped" , "Out for delivery" , "Delivered", "Cancelled"],
        default: "Order placed"
    },
    paymentMethod:{
        type: String,
        enum: ["UPI" , "Credit Card" , "Debit Card" , "Net Banking" , "COD"],
        default: "COD"
    }
} , {timestamps: true});

const orderModel = mongoose.model("Order" , orderSchema);
export default orderModel;