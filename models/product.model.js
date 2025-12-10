import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    description: {
        type: String,
        unique: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    productImage: {
        type: String,
        required: true
    },
    isInStock: {
        type: Boolean,
        default: true
    },
    rating: {
        type: Number,
        required: true,
        default: 3
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

const Product = mongoose.model('Product', productSchema);

export default Product;