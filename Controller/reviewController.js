import { listReviews, getReviewById, createReview, editReview, removeReview } from '../services/reviewService.js'
//all reviews
export const getAllReviews = async (req,res) => {
    try {
        const reviews = await listReviews()
        return res.json(reviews)
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong!!' });
    }
}

//1 review
export const getReview = async (req, res) => {
    const id = req.params.id
    try {
        const review = await getReviewById(id)
        if (!review) {
            return res.status(404).json({ error: 'Review not found!!' })
        } return res.json(review)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid review Id!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//new review
export const addReview = async (req,res) => {
    const { productId, userId, rating, comment, createdAt } = req.body
    if (!productId || !userId || !rating || !comment || !createdAt) {
        return res.status(400).json({ error: 'All fields are required!!' })
    }
    try {
        const review = await insertReview(productId, userId, rating, comment, createdAt)
        return createReview.status(201).json({
            message: 'Review was added successfully!!',
            review
        })
    } catch (err) {
        if (err.code === '22001') {
            return res.status(400).json({ error: 'Invalid values!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

//update review
export const updateReview = async (req, res) => {
    const id = req.params.id
    const { productId, userId, rating, comment, createdAt } = req.body
    try {
        const review = await editReview(id, productId, userId, rating, comment, createdAt)
        if (!review) {
            return res.status(404).json({ error: 'Review not found!!' })
        }
        return res.json(review)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid review id' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

//delete review
export const deleteReview = async (req, res) => {
    const reviewId = req.params.id
    try {
        const review = await removeReview(reviewId)
        if (!review) {
            return res.status(404).json({ error: 'Review Does not exist!!' })
        }
        return res.json({
            message: 'Review Deleted Successfully!!',
            review
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid Review Id!!' })
        }
        return res.status(500).json({ error: 'Something Went wrong!!' })
    }
}
