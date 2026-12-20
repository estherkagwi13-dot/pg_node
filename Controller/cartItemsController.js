import {
    listCartItems,
    getcartItem,
    addItemToCart,
    editCartItem,
    removeCartItem,
    clearCart
} from '../services/cartItemsService.js'
//get all items in cart
export const getcartItems = async (req, res) => {
    const cartId = req.params.cartId
    try {
        const items = await listCartItems(cartId)
        return res.json(items)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid cartId!!' })
        }
        return res.status(500).json({ error: 'Something Went Wrong!!' })
    }
}
//get one item
export const getCartItemById = async (req, res) => {
    const id = req.params.id
    try {
        const item = await  getcartItem(id)
        if(!item){
            return res.status(404).json({error:'Cart item not found!!'})
        }
        return res.json(item)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid Cart Item Id!!' })
        }
        return res.status(500).json({ error: 'Something went Wrong!!' })
    }
}
//add product/item to cart
export const addCartItem = async (req, res) => {
    const { cartId, productId, quantity } = req.body
    if (!cartId || !productId || !quantity) {
        return res.status(400).json({ error: 'cartId,ProductId and quantity required to add a product to cart!!' })
    }
    try {
        const result = await addItemToCart(cartId, productId, quantity)
        if (result.error === 'invalidQuantity') {
            return res.status(400).json({ error: 'Quantity must be more that 0' })
        }
        return res.status(201).json({
            message: 'Item Added to cart Successfully!!',
            item: result.item
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid cartId or productId!!' })
        }
        if (err.code === '23503') {
            return res.status(400).json({ error: 'Cart or product does not exist!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//change  the quantity of item
export const updateCartItem = async (req, res) => {
    const id = req.params.id
    const { quantity } = req.body
    if (!quantity) {
        return res.status(400).json({ error: 'Please enter quantity!!' })
    }
    try {
        const result = await editCartItem(id, quantity)
        if (result.error === 'invalidQuantity') {
            return res.status(400).json({ error: 'Quantity must be more than 0' })
        }
        if (!result.item) {
            return res.status(404).json({ error: 'Cart Item not found!!' })
        }
        return res.json(result.item)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid cart item Id!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//remove one item
export const deleteCartItem = async (req, res) => {
    const id = req.params.id
    try {
        const item = await removeCartItem(id)
        if (!item) {
            return res.status(404).json({ error: 'Cart item does not exist' })
        }
        return res.json({
            message: 'Cart Item deleted successfully!!',
            item
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid cart item Id!!' })
        }
        return res.status(500).json({ error: 'Someting went wrong!!' })
    }
}
//empty cart
export const emptyCart = async (req, res) => {
    const cartId = req.params.cartId
    try {
        const items = await clearCart(cartId)
        return res.json({
            message: 'Cart emptied successfull!!',
            removed: items.length
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid cart Id!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}