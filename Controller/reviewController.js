import { listReviews, getReviewById, createReview, editReview, removeReview } from '../services/reviewService.js'
//all reviews
export const gettAllReviews = async () => {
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
        return res.status(500).json({ error: 'Somethig went wrong!!' })
    }
}
//new review


//update review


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
