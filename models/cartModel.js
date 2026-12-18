import pool from '../Db/database.js'
//finds carts
export const findCartByUser = async (userId) => {
    const result = await pool.query(
        'SELECT * FROM cart WHERE userId=$1',
        [userId]
    )
}
//creates the cart for the user
export const insertCart = async (userId) => {
    const result = await pool.query(
        'INSERT INTO cart(userId)VALUES($1) RETURNING *',
        [userId]
    )
    return result.rows[0]
}
//delete the cart
export const deleteCartById = async (cartId) => {
    const result = await pool.query(
        'DELETE FROM cart WHERE cartId=$1 RETURNING *',
        [cartId]
    )
    return result.rows[0]
}

//
export const findCartWithOwner = async (userId) => {
    const result = await pool.query(
        `SELECT c.cartId,c.createdAt,c.updatedAt,
                u.userId, u.username, u.fullName, u.email
            FROM cart c
            JOIN users u ON u.userId = c.userId
            WHERE c.userId = $1`,
    [userId]
    )
    return result.rows[0]
}