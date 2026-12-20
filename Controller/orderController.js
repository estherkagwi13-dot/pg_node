import { listOrders, getOrder, listOrdersByUser, createOrder, editOrder, removeOrder } from '../services/orderService.js'

//get all orders
export const getAllOrders = async (req, res) => {

    try {
        const orders = await listOrders()
        return res.json(orders)
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//get 1 order
export const getOrderById = async (req, res) => {
    const id = req.params.id
    try {
        const order = await getOrder(id)
        if (!order) {
            return res.status(404).json({ error: 'Order not found!' })
        }
        return res.json(order)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid Order Id!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//get 1 user's orders
export const getUserOrders = async (req, res) => {
    const userId = req.params.userId
    try {
        const orders = await listOrdersByUser(userId)
        if (orders.length === 0) {
            return res.status(404).json({ error: 'No orders for this user!!' })
        }
        return res.json(orders)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid user Id!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//add order
export const addOrder = async (req, res) => {
    const { userId, totalAmount } = req.body
    if (!userId || totalAmount === undefined) {
        return res.status(400).json({ error: 'userId and totalAmount are required!!' })
    }
    try {
        const result = await createOrder(userId, totalAmount)
        if (result.error === 'invalidAmount') {
            return res.status(400).json({ error: 'Total amount must be more than 0!!' })
        }
        return res.status(201).json({
            message: 'Order added successfully!!',
            order: result.order
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid userId or totalAmount!!' })
        }
        if (err.code === '23503') {
            return res.status(400).json({ error: 'User does not exist!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//update order
export const updateOrder = async (req, res) => {
    const id = req.params.id
    const { totalAmount, status } = req.body
    try {
        const result = await editOrder(id, totalAmount, status)
        if (result.error === 'invalidAmount') {
            return res.status(400).json({ error: 'Total amount must be more than 0!!' })
        }
        if (result.error === 'invalidStatus') {
            return res.status(400).json({ error: 'Status must be pending, paid, delivered or cancelled!!' })
        }
        if (!result.order) {
            return res.status(404).json({ error: 'Order not found!!' })
        }
        return res.json(result.order)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid order Id or amount!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

//delete order
export const deleteOrder = async (req, res) => {
    const id = req.params.id
    try {
        const order = await removeOrder(id)
        if (!order) {
            return res.status(404).json({ error: 'Order does not exist!!' })
        }
        return res.json({
            message: 'Order deleted successfully!!',
            order
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid order Id!!' })
        }
        if (err.code === '23503') {
            return res.status(409).json({ error: 'This order is linked to other records!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}