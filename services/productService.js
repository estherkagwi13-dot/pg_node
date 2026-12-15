import {findAllProduct,findProductById,insertProduct,updateProductById,deleteProductById, findProductByCategory}from "../models/productModel.js"
//all products
export const listProducts=async()=>{
    const products=await findAllProduct()
    return products
}
//products by id
export const getProductById=async(id)=>{
    const product=await findProductById(id)
    return product

}
//by category
export const listProductsByCategory=async(category)=>{
    const products=await findProductByCategory(category)
    return (products)
}
//add product
export const registerProduct=async(productname,price,productdesc,stock,categoryid,userid)=>{
    const product=await insertProduct(productname,price,productdesc,stock,categoryid,userid)
    return product
}
//update product
export const editProduct=async(id,productname,price,productdesc,stock,categoryid,userid)=>{
    const product=await updateProductById(id,productname,price,productdesc,stock,categoryid,userid)
    return product
}
//delete product
export const removeProduct=async(id)=>{
    const product=await deleteProductById(id)
    return product
}