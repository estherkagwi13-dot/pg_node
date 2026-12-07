import database from '../Db/database.js'
const products = database.products
let nextId = Math.max(...products.map((p) => p.id)) + 1

//get all products
export const getAllProducts = (req, res) => {
    return res.json(products)
}

//get 1 product
export const getProduct = (req, res) => {
    const id = req.params.id
    const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({ error: 'Product Not found!' })
    }
    return res.json(product)
}

//filter by category
export const getProductByCategory = (req, res) => {
    const category = req.params.category
    const productByCategory = products.filter((p) => p.category === category)
    if (productByCategory.length === 0) {
        return res.status(404).json({ error: 'No product in this category!' })
    }
    return res.json(productByCategory)
}
//add product
export const addProduct = (req, res) => {
    const { product_name, description, price, category, seller_id, stock } = req.body
    if (!product_name || !description || !price || !category || !seller_id || stock === undefined) {
        return res.status(400).json({ error: 'All fields are required for new product registration!' })
    }
    const newProduct = {
        id: nextId++,
        product_name,
        description,
        price,
        category,
        seller_id,
        stock
    }
    products.push(newProduct)
    return res.status(201).json({
        message: 'New product added successfully!',
        products
    })
}
//update product
export const updateProduct = (req, res) => {
    const id = req.params.id
    const { newProduct_name, newDescription, newPrice, newCategory, newSeller_id, newStock } = req.body
    const product = products.find((product) => product.id === Number(id))
    if (!product) {
        return res.status(404).json({ error: 'Product not found!' })
    }
    if (newProduct_name) {
        product.product_name = newProduct_name
    } if (newDescription) {
        product.description = newDescription
    } if (newPrice) {
        product.price = newPrice
    } if (newCategory) {
        product.category = newCategory
    } if (newSeller_id) {
        product.seller_id = newSeller_id
    } if (newStock !== undefined) {
        product.stock = newStock
    } return res.json(products)

}
//delete product
export const deleteProduct = (req, res) => {
    const productId = req.params.id
    const productIndex = products.findIndex((product) => product.id === Number(productId))
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product does not exist!!' })
    }
    const deletedProduct = products.splice(productIndex, 1)
    return res.json({
        message: 'Product Deleted Successfully!',
        product: deletedProduct[0]
    })
}