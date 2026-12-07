import express from 'express'
import { getAllOrders, getOrder, filterByAmount, addOrder, updateOrder, deleteOrder } from '../Controller/orderController.js'
const route = express.Router()

//endpoints
route.get('/all-orders', getAllOrders)
route.get('/:id', getOrder)
route.get('/amount/:total_amount', filterByAmount)
route.post('/add-order', addOrder)
route.put('/update/:id', updateOrder)
route.delete('/delete/:id', deleteOrder)

export default route
