import {findCartByUser,insertCart,deleteCartById} from '../models/cartModel.js'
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
//deletes cart
export const removeCart=async(cartId)=>{
    const cart =await deleteCartById(cartId)
    return cart
}