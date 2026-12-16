import express from 'express'
import { getAllReviews, getReview, addReview, updateReview, deleteReview } from '../Controller/reviewController.js'
const route=express.Router()

route.get('/all-reviews', getAllReviews)
route.get('/:id',getReview)
route.post('/add-review',addReview)
route.put('/update/:id',updateReview)
route.delete('/delete/:id',deleteReview)

export default route