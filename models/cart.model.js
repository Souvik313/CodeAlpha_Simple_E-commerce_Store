import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    description:{
        type: String,
    },
    price:{
        type: Number,
        required: true
    },
    productImage:{
            type: String,
            required: true
    },
    isInStock:{
            type: Boolean,
            default: true
    },
    rating:{
            type: Number,
            required: true,
            default: 3
    },
    owner:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
    },
    productId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    quantity: {
        type: Number,
        default: 1
    }
    
});

const cart = mongoose.model("Cart" , cartSchema);
export default cart;