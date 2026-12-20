import express from 'express'
import {
    getAllOrders,
    getOrderById,
    addOrder,
    updateOrder,
    deleteOrder,
    getUserOrders
} from '../Controller/orderController.js'
const route = express.Router()

//endpoints
route.get('/all-orders', getAllOrders)
route.get('/user/:userId',getUserOrders)
route.post('/add-order', addOrder)
route.put('/update/:id', updateOrder)
route.delete('/delete/:id', deleteOrder)
route.get('/:id',getOrderById)

export default route
