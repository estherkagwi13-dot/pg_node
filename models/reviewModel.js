import pool from '../Db/database.js'
//reviewId,productId,userId,rating,comment,createdAt
//all reviews
export const findAllReviews = async () => {
    const result = await pool.query('SELECT * FROM reviews')
    return result.rows
}
//review by id
export const findReviewById = async (id) => {
    const result = await pool.query('SELECT * FROM reviews WHERE reviewId=$1',
        [id]
    )
    return result.rows[0]
}
//add review
export const insertReview = async (productId, userId, rating, comment, createdAt) => {
    const result = await pool.query('INSERT INTO reviews(productId,userId,rating,comment,createdAt)VALUES($1,$2,$3,$4,$5) RETURNING *',
        [productId, userId, rating, comment, createdAt]
    )
    return result.rows[0]
}
//update review
export const updateReview = async (id, productId, userId, rating, comment, createdAt) => {
    const result = await pool.query(
        'UPDATE reviews SET productId=COALESCE($1,productId),userId=COALESCE($2,userId),rating=COALESCE($3,rating),comment=COALESCE($4,comment),createdAt=COALESCE($5,createdAt) WHERE reviewId=$6 RETURNING *',
        [productId, userId, rating, comment, createdAt,id]
    )
    return result.rows[0]
}
//delete review
export const deleteReviewById = async (id) => {
    const result = await pool.query(
        'DELETE FROM reviews WHERE reviewId=$1 RETURNING *',
        [id]
    )
    return result.rows[0]
}