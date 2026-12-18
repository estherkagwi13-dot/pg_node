import { Result } from 'pg'
import pool from '../Db/database.js'
//all items in one cart
export const findItemsByCart = async (cartId) => {
    const result = await pool.query(
    'SELECT * FROM cartItems WHERE cartId=$1',
    [cartId]
)
return result.rows
}
//one item in the cart
export const findCartitemById=async(cartItemId)=>{
    const result=await pool.query(
        'SELECT * FROM cartItems WHERE cartItemId=$1',
        [cartItemId]
    )
    return result.rows[0]
}
//check if the item is in the cart
export const findItemInCart=async(cartid,productId)=>{
    const result=await pool.query(
        'SELECT * FROM cartItems WHERE cartId=$1 AAND productId=$2',
        [cartid,productId]
    )
    return result.rows[0]
}
//add item in the cart
export const insertcartItem=async(cartId,productId,quantity)=>{
    const result=await pool.query(
        'INSERT INTO cartItems(cartId,product,quantity)VALUES($1,$2,$3) RETURNING *',
        [cartId,productId,quantity]
    )
    return result.rows[0]
}
//change quantity of items in the cart
export const updateCartItemById=async(cartItemId,quantity)=>{
    const result=await pool.query(
        'UPDATE cartItems SET quantity=COALESCE($1,quantity),WHERE cartItemId=$2 RETURNING *',
        [cartItemId,quantity]
    )
    return result.rows[0]
}
//remove items on cart
export const deleteItemsByCart=async(cartId)=>{
    const result=await pool.query(
        'DELETE FROM cartItems WHERE cartId=$1 RETURNING*',
        [cartId]
    )
    return result.rows
}
//items and products join
export const findItemsWithProducts=async(cartId)=>{
    const result=await pool.query(
        `SELECT ci.cartItemsId,ci.quantity,ci.addedAt,
        p.productId,p.productName,p.price,p.productDesc
        FROM cartItems ci
        JOIN products p ON p.productId=ci.productId
        WHERE ci.cardId=$1`,
        [cartId]
    )
    return result.rows
}