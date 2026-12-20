import pool from '../Db/database.js'

//all orders
export const findAllOrders = async () => {
    const result = await pool.query(
        `SELECT o.orderid, o.totalamount,o.status,o.orderdate,
                u.userid, u.username,u.fullname
                FROM orders o
                JOIN users u ON u.userid=o.userid`
    )
    return result.rows
}
//1 order by id and user details
export const findOrderById=async(orderid)=>{
    const result=await pool.query(
        `SELECT o.orderid,o.totalamount,o.status,o.orderdate,
        u.userid,u.username,u.fullname,u.email
        FROM orders o
        JOIN users u ON u.userid=o.userid
        WHERE o.orderid=$1`,
        [orderid]
    )
    return result.rows[0]
}
//orders from a user
export const findOrdersByUser=async(userid)=>{
    const result= await pool.query(
        'SELECT * FROM orders WHERE userid=$1',
        [userid]
    )
    return result.rows
}
//add order
export const insertOrder=async(userid,totalamount)=>{
    const result=await pool.query(
        'INSERT INTO orders(userid,totalamount) VALUES($1,$2) RETURNING *',
        [userid,totalamount]
    )
    return result.rows[0]
}
//updating orders(status of the order(pending/active/totals))
export const updateOrderById=async(orderid,totalamount,status)=>{
    const result=await pool.query(
        'UPDATE orders SET totalamount=COALESCE($1,totalamount),status=COALESCE($2,status) WHERE orderid=$3 RETURNING*',
        [totalamount,status,orderid]
    )
    return result.rows[0]
}
//delete an order
export const deleteOrderById=async(orderid)=>{
    const result=await pool.query(
        'DELETE FROM orders WHERE orderid=$1 RETURNING*',
        [orderid]
    )
    return result.rows[0]
}