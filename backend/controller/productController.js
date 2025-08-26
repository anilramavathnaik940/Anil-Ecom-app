
import Product from "../models/productModel.js"
import User from "../models/userModel.js";


export const getAllProducts = async(req, res)=> {
    try {
        const products = await Product.find({});
        res.json({products});

    } catch (error) {
        res.status(400).json({error})
    }
};

export const postProducts = async(req, res)=> {
    const {customerId, cartItems} = req.body;

    try {
        const user = await User.findById(customerId);
        const productId = Object.keys(cartItems);
        const products = await Product.find({ _id: { $in: productId}});

        if(!user) {
            return res.status(400).json({message:"No user is found"})
        }
        
        if(products.length !== productId.length) {
            return res.status(400).json({message: "No product is found"})
        }
        
        let totalPrice = 0;

        for(const item in cartItems) {
            const product = products.find((product) => product._id === item)
            
            if(!product) {
                return res.status(400).json({message: "No product is found"})
            }

            if(product.stockQuantity < cartItems[item]) {
                return res.status(400).json({message: "Out of Stock"})
            }

            totalPrice += product.price * cartItems[item]
        }

        if(user.availableMoney < totalPrice) {
            return res.status(400).json({message: "No available money "})
        }

        user.availableMoney -= totalPrice;
        user.purchasedItems.push(...productId)
        
        await user.save()
        await Product.updateMany({_id: {$in: productId}}, {$inc: {stockQuantity: -1}})
        
        res.json({purchasedItems: user.purchasedItems })
    } catch (error) {
        res.status(400).json({error})
    }
}