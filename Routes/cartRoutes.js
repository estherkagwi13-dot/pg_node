import express from 'express'
import { getCart, addCart, deleteCart, getAllCarts } from '../Controller/cartController.js'
import { verifyToken, authorizeRoles,authorizeSelfOrAdmin } from '../middleware/authMiddleware.js'

const route = express.Router()
//endpoints
route.get('/user/:userId', verifyToken,authorizeSelfOrAdmin('userId'), getCart)
route.post('/add-cart', addCart)
route.get('/all-carts', verifyToken, authorizeRoles('admin'), getAllCarts)//only admins can read all carts
route.delete('/delete/:id', deleteCart)

export default route
