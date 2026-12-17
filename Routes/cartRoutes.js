import express from 'express'
import{getCart,addCart,deleteCart} from '../Controller/cartController.js'

const route=express.Router()
//endpoints
route.get('/user/:userId',getCart)
route.post('/add-cart',addCart)
route.delete('/delete/:id',deleteCart)

export default route
