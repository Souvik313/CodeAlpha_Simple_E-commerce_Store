import orderModel from "../models/order.model.js";
import cart from "../models/cart.model.js";
export const placeOrder = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { cartItemId, address, paymentMethod } = req.body;

    if (!address || !cartItemId) {
      return res.status(400).json({
        success: false,
        message: "Address and cart item ID are required"
      });
    }

    const cartItem = await cart.findOne({
      _id: cartItemId,
      owner: userId
    });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found"
      });
    }

    const existingOrder = await orderModel.findOne({
      customer: userId,
      "orderItems.productId": cartItem.productId
    });

    if (existingOrder) {
      return res.status(400).json({
        success: false,
        message: "This product is already ordered."
      });
    }

    const orderPrice = cartItem.quantity * cartItem.price;

    const newOrder = await orderModel.create({
      customer: userId,
      address,
      orderItems: [
        {
          productId: cartItem.productId,
          quantity: cartItem.quantity,
        },
      ],
      paymentMethod,
      orderPrice
    });

    await cart.findByIdAndDelete(cartItemId);

    return res.status(200).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getOrder = async(req , res , next) => {
  try{
    const orderId = req.params.id;
    const orderDetails = await orderModel.findById(orderId);
    if(!orderDetails){
      return res.status(404).json({
        success: false,
        message : "No such order found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Order fetched successfully",
      orderDetails: orderDetails
    })

  } catch(err) {
    console.log(err);
    next(err);
  }
}
export const getAllOrders = async(req , res , next) => {
    try{
        const orders = await orderModel
        .find({ customer: req.user._id })
        .populate({ path: "orderItems.productId" , model: "Product"});
        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            orders: orders
        })
    } catch(error){
        console.log(error);
        next(error);
    }
}

export const cancelOrder = async(req , res , next) => {
    try{
        const orderId = req.params.id;
        const updatedOrder = await orderModel.findByIdAndDelete(orderId);
        if(!updatedOrder) {
            res.status(404).json({
                success: false,
                message: "No such order found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Order successfully cancelled",
            deletedOrder: updatedOrder
        })

    } catch(error) {
        console.log(error);
        next(error);
    }
}

export const updateOrder = async(req , res , next) => {
  try{
  const orderId = req.params.id;
  const {address} = req.body;
  const updatedOrder = await orderModel.findByIdAndUpdate(orderId , {address} , {new: true});
  if(!updatedOrder){
    res.status(404).json({
      success: false,
      message: "No such order found"
    })
  }

  res.status(200).json({
    success: true,
    mesage: "order updated successfully",
    order: updatedOrder
  })

} catch(err) {
  console.log(err);
  next(err);
}};

