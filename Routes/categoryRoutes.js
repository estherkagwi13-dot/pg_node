import express from 'express'
import { getAllCategories, getCategory, addCategory, updateCategory, deleteCategory } from '../Controller/categoryController.js'
const route = express.Router()

//endpoints
route.get('/all-categories', getAllCategories)
route.get('/:id', getCategory)
route.post('/add-category', addCategory)
route.put('/update/:id', updateCategory)
route.delete('/delete/:id', deleteCategory)

export default route
