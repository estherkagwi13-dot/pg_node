import database from '../Db/database.js'
import { insertCategory } from '../models/categoryModel.js'
import { listCategories, getCategoryById, createCategory, editCategory, removeCategory } from '../services/categoryService.js'

//get all categories
export const getAllCategories = async (req, res) => {
    try {
        const categories = await listCategories()
        return res.json(categories)
    } catch (err) {
        return res.status(500).json({ error: 'SOmething Went WRONG!!' })
    }
}

//get 1 category
export const getCategory = async (req, res) => {
    const id = req.params.id
    try {
        const category = await getCategoryById(id)
        if (!category) {
            return res.status(404).json({ error: 'Category not found!!' })
        } return res.json(category)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid category id!!' })
        }
        return res.status(500).json({ eroor: 'Something went wrong!!' })
    }
}
//add new category
export const addCategory = async (req, res) => {
    const { categoryname, categorydesc, ismain, maincategegoryid } = req.body
    if (!categoryname || !categorydesc || !ismain || !maincategegoryid) {
        return res.status(400).json({ error: 'Enter all fields!' })
    }
    try {
        const category = await insertCategory(categoryname, categorydesc, ismain, maincategegoryid)
        return res.status(201).json({
            message: 'Category Added successfully!!',
            category
        })

    } catch (err) {
        if (err.code === '22001') {
            return res.status(400).json({ error: 'Invalid Values!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//update a category
export const updateCategory = async (req, res) => {
    const id = req.params.id
    const { newCategoryname, newCategorydesc, newIsmain, newMainCategegoryid } = req.body
    try {
        const category = await editCategory(id, newCategoryname, newCategorydesc, newIsmain, newMainCategegoryid)
        if (!category) {
            return res.status(404).json({ error: 'Category Not found!!' })
        }
        return res.json(category)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(404).json({ error: 'Invalid category Id!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

//delete a category
export const deleteCategory = async (req, res) => {
    const categoryId = req.params.id
    try {
        const category = await removeCategory(categoryId)
        if (!category) {
            return res.status(404).json({ error: 'Category Does Not exist!!' })
        }
        return res.json({
            message: 'Category Deleted Successfully!!',
            category
        })
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid category Id' })
        }
        if (err.code === '23503') {
            return res.status(409).json({ error: 'Category is linked to other records!!' })
        }
        return res.status(500).json({ error: 'Something Went wrong' })
    }
}
