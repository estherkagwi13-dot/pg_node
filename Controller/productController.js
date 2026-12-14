import pool from '../Db/database.js'
import { listProducts, getProductById, createProduct, editProduct, removeProduct, listProductsByCategory } from '../services/productService.js'
//const products = database.products
//let nextId = Math.max(...products.map((p) => p.id)) + 1

//get all products
export const getAllProducts = async (req, res) => {
    try {
        const products = await listProducts()
        return res.json(products)
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong!' })
    }
}

//get 1 product
export const getProduct = async (req, res) => {
    const id = req.params.id
    try {
        const product = await getProductById(id)
        if (!product) {
            return res.status(404).json({ error: 'Product Not found!!' })
        } return res.json(product)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid Product Id!!' })
        } return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

//filter by category
export const getProductByCategory = async (req, res) => {
    const category = req.params.category
    try {
        const products = await listProductsByCategory(category)
        if (products.length === 0) {
            return res.status(404).json({ error: 'No products under that category!!' })
        } return res.json(products)
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//add product
export const addProduct = async (req, res) => {
    const { productname, productdesc, price, categoryid, userid, stock } = req.body
    if (!productname || !description || !price || !categoryid || !userid || stock === undefined) {
        return res.status(400).json({ error: 'All fields are required for new product registration!' })
    }
    try {
        const product = await createProduct(productname, price, productdesc, stock, categoryid, userid)
        return res.status(201).json({
            message: 'New product Added successfully!',
            product
        })
    } catch (err) {
        if (err.code === '22001') {
            return res.status(400).json({ error: 'Invalid values' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//update product
export const updateProduct = async (req, res) => {
    const id = req.params.id
    const { newProductName, newProductDesc, newPrice, newCategoryid, newUserid, newStock } = req.body
    try {
        const product = await editProduct(newProductName, newPrice, newProductDesc, newStock, newCategoryid, newUserid)
        if (!product) {
            return res.status(404).json({ error: 'Product Not found!!' })
        } return res.json(user)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid product Id!!' })
        }
        return res.status(500).json({ error: 'Something went Wrong!!' })
    }
}
//delete product
export const deleteProduct = async (req, res) => {
    const productId = req.params.id
    try {
        const product=await deleteProduct(productId)
        if(!product){
            return res.status(404).json({error:'Product does not exist!!'})
        }
        return res.json({
            message:'Product Deleted Successfully!!',
            product
        })
    } catch (err) {
        if(err.code==='22P02'){
            return res.status(400).json({error:'Invalid Product Id!!'})
        }
        if(err.code==='23503'){
            return res.status(409).json({error:'This product is linked to other records!!'})
        }
        return res.status(500).json({error:'Something went wrong!!'})
    }
}