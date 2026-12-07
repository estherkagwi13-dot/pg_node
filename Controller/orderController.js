import database from "../Db/database.js";
const orders = database.orders
const users=database.users
const orderItems=database.order_items
const products=database.products
let nextId = Math.max(...orders.map((o) => o.id)) + 1

//get all orders
export const getAllOrders = (req, res) => {
    return res.json(orders)
}
//get 1 order
export const getOrder = (req, res) => {
    const id = req.params.id
    const order = orders.find((o) => o.id === Number(id))
    if (!order) {
        return res.status(404).json({ error: 'Order not found!' })
    }
    const customer=users.find((u)=>u.id===order.user_id)
    return res.json({...order,customer})
}
//filter by amount//match the json db on naming the amount part//
export const filterByAmount = (req, res) => {
    const total_amount = req.params.total_amount
    const orderByAmount = orders.filter((o) => o.total_amount === Number(total_amount))
    if (orderByAmount.length === 0) {
        return res.status(404).json({ error: 'No Order with that amount' })
    }
    return res.json(orderByAmount)
}
//add new order
export const addOrder = (req, res) => {
    const { user_id, total_amount, status, created_at } = req.body
    if (!user_id || !total_amount || !status || !created_at) {
        return res.status(400).json({ error: 'All field are required to add an order!' })
    }
    const newOrder = {
        id: nextId++,
        user_id,
        total_amount,
        status,
        created_at
    }
    orders.push(newOrder)
    return res.status(201).json({
        message: 'New order added successfully!',
        orders
    })
}
//update order
export const updateOrder = (req, res) => {
    const id = req.params.id
    const { newUser_id, newTotal_amount, newStatus, newCreated_at } = req.body
    const order = orders.find((order) => order.id === Number(id))
    if (!order) {
        return res.status(404).json({ error: 'Order not found' })
    }
    if (newUser_id) {
        order.user_id = newUser_id
    }
    if (newTotal_amount) {
        order.total_amount = newTotal_amount
    }
    if (newStatus) {
        order.status = newStatus
    }
    if (newCreated_at) {
        order.created_at = newCreated_at
    }
    return res.json(orders)
}
//delete order
export const deleteOrder = (req, res) => {
    const orderId = req.params.id
    const orderIndex = orders.findIndex((order) => order.id === Number(orderId))
    if (orderIndex === -1) {
        return res.status(404).json({ error: 'Order does not exist!!' })
    }
    const deletedOrder = orders.splice(orderIndex, 1)

    return res.json({
        message: 'Order deleted successfully!',
        order: deletedOrder[0]
    })
}