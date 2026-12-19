import {findItemsWithProducts,
    findCartitemById,
    findItemInCart,
    insertcartItem,
    updateCartItemById,
    deleteItemsByCart,
    deleteCartItemById
}from '../models/cartItemsModel.js'
//list a cart's item with the product details
export const listCartItems=async(cartid)=>{
    const items=await findItemsWithProducts(cartid)
    return items
}
//get one item
export const gercartItem=async(cartitemid)=>{
    const item=await findCartitemById(cartitemid)
    return item
}
//add  a product in a cart(quantity)
export const addItemToCart=async(cartid,productid,quantity)=>{
    if(quantity<1){
        return{error:'Invalid Quantity!!'}
    }
    const existing=await findItemInCart(cartid,productid)
    if(existing){
        const updated=await updateCartItemById(existing.cartitemid,existing.quantity+quantity)
        return {item:updated}
    }
    const item=await insertcartItem(cartid,productid,quantity)
    return{item}
}
//change the quantity of an item
export const editCartItem=async(cartitemid,quantity)=>{
    if(quantity<1){
        return {error:'Invalid Quantity!!'}
    }
    const item=await updateCartItemById(cartitemid,quantity)
    return{item}
}
// remove item
export const removeCartItem=async(cartitemid)=>{
    const item=await deleteCartItemById(cartitemid)
    return item
}
//empty the whole cart
export const clearCart=async=async(cartid)=>{
    const items=await deleteItemsByCart(cartid)
    return items
}