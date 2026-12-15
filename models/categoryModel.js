import pool from '../Db/database.js'
//all categories
export const findAllCategories=async()=>{
    const result =await pool.query('SELECT * FROM categories')
    return result.rows
}

//1 category
export const findCategoryById=async(id)=>{
    const result=await pool.query('SELECT * FROM categories WHERE categoryid=$1',
        [id]
    )
    return result.rows[0]
}
//add new category
export const insertCategory=async(categoryname,categorydesc,ismain,maincategegoryid)=>{
    const result =await pool.query('INSERT INTO categories (categoryname,categorydesc,ismain,maincategegoryid)VALUES($1,$2,$3,$4)RETURNING *',
        [categoryname,categorydesc,ismain,maincategegoryid]
    )
    return result.rows[0]
}
//update category
export const updateCategoryById=async(categoryname,categorydesc,ismain,maincategegoryid)=>{
    const result=await pool.query(
        'UPDATE categories SET categoryname=COALESCE($1,categoryname),categorydesc=COALESCE($2,categorydesc),ismain=COALESCE($3,ismain),maincategegoryid=COALESCE($4,maincategoryid) WHERE categoryid=$5 RETURNING *',
        [categoryname,categorydesc,ismain,maincategegoryid]
    )
    return result.rows[0]
}
//delete category
export const deleteCategoryById=async(id)=>{
    const result=await pool.query(
        'DELETE FROM categories WHERE categoryid=$1 RETURNING *',
        [id]
    )
    return result.rows[0]
}