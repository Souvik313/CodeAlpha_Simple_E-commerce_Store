import categoryModel from "../models/category.model.js";

export const createNewCategory = async(req , res , next) => {
    try{
        const {name} = req.body;
        const newCategory = await categoryModel.create({name});

        res.status(200).json({
            success: true,
            message: "Category created successfully",
            _id: newCategory._id,
            category: newCategory.name
        })
    } catch(error) {
        next(error);
    }
};

export const getAllCategories = async(req , res , next) => {
    try{
        const categories = await categoryModel.find();
        res.status(200).json({
            success: true,
            data: categories
        })
    } catch(error) {
        next(error)
    }
};

export const getCategory = async(req , res , next) => {
    try{
        const category = await categoryModel.findById(req.params.id);

        if(!category) {
            const error = new Error("Category not found");
            error.statusCode = 500;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Category found",
            category: category
        })
    } catch(error) {
        next(error)
    }
};