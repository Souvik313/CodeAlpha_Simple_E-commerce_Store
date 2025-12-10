import cart from "../models/cart.model.js";

export const addToCart = async(req , res , next) => {
    try{
        const {name , price , description , isInStock , rating , productImage, quantity, productId} = req.body;

        if(!req.user || !req.user._id){
           return res.status(401).json({
            success: false,
            message: "Unauthorized"
           })
        }

        const userId = req.user._id;

        let cartItem = await cart.findOne({owner:userId, productId});
        if(cartItem){
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            cartItem = new cart({owner: userId , name , price , description , isInStock , rating , productImage, quantity, productId})
            await cartItem.save();
        }

        res.status(200).json({
            success: true,
            message: "Cart updated successfully",
        })

    } catch(error) {
        res.status(400).json({
            message: "Error adding to cart",
            error: error
        })
        next(error);
    }
};

export const getCartItems = async(req , res , next)=> {
    try{
        const cartItems = await cart.find({owner: req.user._id});
        res.status(200).json({
            success: true,
            items: cartItems
        })
    } catch(error) {
        console.log(error);
        next(error);
    }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "productId is required",
      });
    }

    const cartItem = await cart.findOne({
      owner: req.user._id,
      productId,
    });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }
    if (cartItem.quantity <= 1) {
      await cartItem.deleteOne(); 
    } else {
      cartItem.quantity -= 1;
      await cartItem.save();
    }

    const updatedCart = await cart.find({ owner: req.user._id });

    return res.status(200).json({
      success: true,
      message: "Cart updated",
      items: updatedCart,
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
};


