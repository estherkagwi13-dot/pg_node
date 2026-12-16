import {findAllReviews,findReviewById,insertReview,updateReview,deleteReviewById} from '../models/reviewModel.js'
//all reviews
export const listReviews=async()=>{
    const reviews=await findAllReviews()
    return reviews
}
//review 1
export const getReviewById=async(id)=>{
    const review=await findReviewById(id)
    return review
}
//add review
export const createReview=async(productId,userId,rating,comment,createdAt)=>{
    const review=await insertReview(productId,userId,rating,comment,createdAt)
    return review
}
//update review
export const editReview=async(id,productId,userId,rating,comment,createdAt)=>{
    const review=await updateReview(id,productId,userId,rating,comment,createdAt)
    return review
}
//delete review
export const removeReview=async(id)=>{
    const review=await deleteReviewById(id)
    return review
}