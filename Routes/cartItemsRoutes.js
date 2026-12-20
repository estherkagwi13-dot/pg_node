import express from 'express'
import{getCartItemById,
    getcartItems,
    addCartItem,
    updateCartItem,
    deleteCartItem,
    emptyCart
}from'../Controller/cartItemsController.js'

const route=express.Router()

//endpoints
route.get('/cart/:cartId',getcartItems)
route.get('/:id',getCartItemById)
route.post('/add-item',addCartItem)
route.put('/update/:id',updateCartItem)
route.delete('/delete/:id',deleteCartItem)
route.delete('/empty/:cartId',emptyCart)

export default route