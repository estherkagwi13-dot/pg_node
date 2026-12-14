import pool from '../Db/database.js'


 export const  findAllUsers=async()=>{
    const result=await pool.query('SELECT userid,username,email, fullname,role FROM users')
    return result.rows 
 }