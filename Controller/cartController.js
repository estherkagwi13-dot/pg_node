import { getFullCart, createCart, listCarts,removeCart } from '../services/cartService.js'

//get all  user's cart
export const getCart = async (req, res) => {
    const userId = req.params.userId
    try {
        const cart = await getFullCart(userId)
        if (!cart) {
            return res.status(404).json({ error: 'Cart Not found!!' })
        }
        return res.json(cart)
    } catch (err) {
        console.log(err.code,err.message)
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid UserId!!' })
        }
        return res.status(500).json({ error: 'Something went Wrong!!' })
    }
}
//create user's cart
export const addCart = async (req, res) => {
    const { userId } = req.body
    if (!userId) {
        return res.status(400).json({ error: 'userId is required!!' })
    }
    try {
        const cart = await createCart(userId)
        if (!cart ) {//check the logic here
            return res.status(409).json({ error: 'This user has  a cart already!!' })
        }
        return res.status(201).json({
            message: 'Cart Created successfully!!',
            cart
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid userId!!' })
        }
        if (err.code === '23503') {
            return res.status(400).json({ error: 'User does not exist!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//all carts
export const getAllCarts=async(req,res)=>{
    try {
        const carts=await listCarts()
        return res.json(carts)
    } catch (err) {
        
    }return res.status(500).json({error:'Something wemt wrong!!'})
}
//delete cart
export const deleteCart = async (req, res) => {
    const cartId = req.param.id
    try {
        const cart = await removeCart(cartId)
        if (!cart) {
            return res.status(404).json({ error: 'Cart does not exist!!' })
        }
        return res.json({
            message: 'Cart Deleted successfully!!',
            cart
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid cartId!!' })
        }
        if (err.code === '23503') {
            return res.status(409).json({ error: 'This cart is linked to other records!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}