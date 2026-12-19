import {findCartByUser,insertCart,deleteCartById, findCartWithOwner,findAllCarts} from '../models/cartModel.js'
import {findItemsWithProducts} from '../models/cartItemsModel.js'
//pulls the user's cart
export const getCartByUser=async(userId)=>{
    const cart =await findCartByUser(userId)
    return cart
}
//checks whether the user has crts and create it
export const createCart=async(userId)=>{
    const existing =await findCartByUser(userId)
    if(existing){
        return null
    }
    const cart=await insertCart (userId)
    return cart
}
//find all carts
export const listCarts=async()=>{
    const carts=await findAllCarts()
    return carts
}
//deletes cart
export const removeCart=async(cartId)=>{
    const cart =await deleteCartById(cartId)
    return cart
}
/**
 * finds the the cart with owners name(1st join)
 */
export const getFullCart=async(userId)=>{
    const cart=await findCartWithOwner(userId)
    if(!cart){
        return null
}
const items=await findItemsWithProducts(cart.cartid)
return {...cart,items}
}