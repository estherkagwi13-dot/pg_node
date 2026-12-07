import database from '../Db/database.js'
const categories = database.categories
let nextId = Math.max(...categories.map((u) => u.id)) + 1

//get all categories
export const getAllCategories = (req, res) => {
    return res.json(categories)
}

//get 1 category
export const getCategory = (req, res) => {
    const id = req.params.id
    const category = categories.find((c) => c.id === Number(id))
    if (!category) {
        return res.status(404).json({ error: 'Category not found!' })
    }
    return res.json(category)
}
//add new category
export const addCategory = (req, res) => {
    const {category_name}=req.body
    if (!category_name) {
        return res.status(400).json({ error: 'Enter category name!' })
    }
    const newCategory = {
        id:nextId++,
        category_name
    }
    categories.push(newCategory)
    return res.status(201).json({
        message: 'Category Added successfully!',
        categories
    })
}
//update a category
export const updateCategory = (req, res) => {
    const id = req.params.id
    const { newCategory_name } = req.body
    const category = categories.find((category) => category.id === Number(id))
    if (!category) {
        return res.status(404).json({ error: 'Category not found' })
    }
    if (newCategory_name) {
        category.category_name = newCategory_name
    }
    return res.json(categories)
}

//delete a category
export const deleteCategory = (req, res) => {
    const categoryId = req.params.id
    const categoryIndex = categories.findIndex((category) => category.id === Number(categoryId))
    if (categoryIndex === -1) {
        return res.status(404).json({ error: 'Category not found' })
    }
    const deletedCategory = categories.splice(categoryIndex, 1)
    return res.json({
        message: 'Category Deleted Successfully!',
        category: deletedCategory[0]
    })
}
