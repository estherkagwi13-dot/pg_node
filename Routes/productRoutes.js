import express from 'express'
import { getAllProducts, getProduct, getProductByCategory, addProduct, updateProduct, deleteProduct } from '../Controller/productController.js'
const route = express.Router()

//endpoints
route.get('/all-products', getAllProducts)
route.get('/:id', getProduct)
route.get('/category/:category', getProductByCategory)
route.post('/add-product', addProduct)
route.put('/update/:id', updateProduct)
route.delete('/delete/:id', deleteProduct)

export default route
