import {findAllCategories,findCategoryById,insertCategory,updateCategoryById,deleteCategoryById} from '../models/categoryModel.js'
//all categories
export const listCategories=async()=>{
    const categories=await findAllCategories()
    return categories
}
//1 category
export const getCategoryById=async(id)=>{
    const category=await findCategoryById(id)
    return category
}
//new category
export const createCategory=async(categoryname,categorydesc,ismain,maincategegoryid)=>{
    const newCategory=await insertCategory(categoryname,categorydesc,ismain,maincategegoryid)
    return newCategory
}
//update category
export const editCategory=async(categoryname,categorydesc,ismain,maincategegoryid)=>{
    const category=await updateCategoryById(categoryname,categorydesc,ismain,maincategegoryid)
    return category
}
//delete category
export const removeCategory=async(id)=>{
    const category=await deleteCategoryById(id)
    return category
}