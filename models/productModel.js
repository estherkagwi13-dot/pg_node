import pool from '../Db/database.js'
//all products
export const findAllProduct = async () => {
    const result = await pool.query(
        `SELECT p.productid,p.productname,p.price,p.productdesc,p.stock,p.categoryid,
                c.categoryname,
               u.userid,u.username AS sellername
               FROM products p
               JOIN users u ON u.userid=p.userid
               JOIN categories c ON c.categoryid=p.categoryid`
    )
    return result.rows
}
//product by id
export const findProductById = async (productid) => {
    const result = await pool.query(
        // 'SELECT * FROM products WHERE productid=$1',
        `SELECT p.productid,p.productname,p.price,p.productdesc,p.stock,p.categoryid,
        c.categoryname,
        u.userid,u.username AS sellername, u.fullname AS sellerfullname
        FROM products p
        JOIN users u ON u.userid=p.userid
        JOIN categories c ON c.categoryid=p.categoryid
        WHERE p.productid=$1`,
        [productid]
    )
    return result.rows[0]
}
//filter by category
export const findProductByCategory = async (category) => {
    const result = await pool.query(
        'SELECT * FROM products WHERE categoryid=$1',
        [category]
    )
    return result.rows
}
//add new product
export const insertProduct = async (productname, price, productdesc, stock, categoryid, userid) => {
    const result = await pool.query('INSERT INTO products(productname,price,productdesc,stock,categoryid,userid)VALUES($1,$2,$3,$4,$5,$6)RETURNING *',
        [productname, price, productdesc, stock, categoryid, userid]
    )
    return result.rows[0]
}
//update product
export const updateProductById = async (id, productname, price, productdesc, stock, categoryid, userid) => {
    const result = await pool.query(
        'UPDATE products SET productname=COALESCE($1,productname),price=COALESCE($2,price),productdesc=COALESCE($3,productdesc),stock=COALESCE($4,stock),categoryid=COALESCE($5,categoryid),userid=COALESCE($6,userid) WHERE productid=$7 RETURNING *',
        [productname, price, productdesc, stock, categoryid, userid, id]
    )
    return result.rows[0]
}
//delete product
export const deleteProductById = async (productId) => {
    const result = await pool.query(
        'DELETE FROM products WHERE productid=$1 RETURNING *',
        [productId]
    )
    return result.rows[0]
}