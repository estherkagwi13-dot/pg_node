import {findAllOrders,
    findOrderById,
    findOrdersByUser,
    insertOrder,
    updateOrderById,
    deleteOrderById
} from '../models/orderModel.js'

//all orders with user's names
export const listOrders=async()=>{
    const orders=await findAllOrders()
    return orders
}
//one order
export const getOrder=async(orderid)=>{
    const order=await findOrderById(orderid)
    return order
}
//1 user's order history
export const listOrdersByUser=async(userid)=>{
    const orders=await findOrdersByUser(userid)
    return orders
}
//new order
export const createOrder=async(userid,totalamount)=>{
    if(Number(totalamount)<=0){
        return {error:'invalidAmount'}
    }
    const order=await insertOrder(userid,totalamount)
    return {order}
}
//change status of order
export const editOrder=async(orderid,totalamount,status)=>{
    if(totalamount!==undefined && Number(totalamount)<=0){
        return{error:'invalidAmount'}
    }
    const allowed=['pending','paid','delivered','cancelled']
    if(status!==undefined && !allowed.includes(status)){
        return{error:'invalidStatus'}
    }
    const order=await updateOrderById(orderid,totalamount,status)
    return{order}
}
//delete order
export const removeOrder=async(orderid)=>{
    const order=await deleteOrderById(orderid)
    return order
}