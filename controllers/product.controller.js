
import Product from "../models/product.model.js";
import categoryModel from "../models/category.model.js";
export const createNewProduct = async(req , res , next) => {
    try{
        const {name , price , category , description , isInStock , rating , productImage } = req.body;
        
        if(!req.user || !req.user._id) {
            return res.status(401).json({success: false , message: "Unauthorized"});
        }

        let categoryId;

        const cat = await categoryModel.findOne({name: category});
        if(!cat){
            const createdCategory = await categoryModel.create({name: category});
            categoryId = createdCategory._id;
        } else {
            categoryId = cat._id;
        }

        const newProduct = await Product.create({
            name,
            price,
            description,
            isInStock: typeof isInStock === 'boolean' ? isInStock : true,
            rating: rating ?? 3,
            productImage : productImage,
            owner: req.user._id,
            category: categoryId
        });

        res.status(200).json({
            success: true,
            data: newProduct,
        })
    } catch(error) {
        next(error);
    }
}

export const getAllProducts = async(req , res , next) => {
    try{
        const products = await Product.find();
        res.status(200).json({
            success: true,
            products: products
        })
    } catch(error) {
        next(error);
    }
}

export const getProductById = async(req , res , next) => {
    try{
        const {id} = req.params;
        const product = await Product.findById(id);
        console.log("Searching for product:" , product);
        if(!product){
            const error = new Error("Product not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            product: product
        })
    } catch(error) {
        next(error);
    }
}

export const getProductByCategory = async(req , res , next) => {
   
    try{
         const {categoryName} = req.params;

    const categorySelected = await categoryModel.findOne({name: { $regex: new RegExp(`^${categoryName}$`, 'i') }});

    if(!categorySelected){
        const error = new Error("Category does not exist");
        error.statusCode = 404;
        throw error;
    }

    const products = await Product.find({category: categorySelected._id});
    res.status(200).json({
        success: true,
        number_of_products: products.length || 0,
        data: products
    })
} catch(err) {
    console.log(err);
    next(err);
}
}

export const getProductByName = async(req , res , next) => {
    try{
        const {name} = req.params;
        const product = await Product.findOne({name: { $regex: new RegExp(`^${name}$`, 'i') }});

        if(!product){
             const error = new Error("Product does not exist");
             error.statusCode = 500;
             throw error;
        }

        res.status(200).json({
            success: true,
            product: product
        })
    } catch(error){
        console.log(error);
        next(error);
    }
}