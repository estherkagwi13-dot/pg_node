//sql querys
import pool from '../Db/database.js'

//all users
export const findAllUsers = async () => {
   const result = await pool.query('SELECT userid,username,email, fullname,role FROM users')
   return result.rows
}
//user role
export const findUserByRole = async (role) => {
   const result = await pool.query(
      'SELECT userId,userName,email,fullname,role FROM users WHERE role=$1',
      [role]
   )
   return result.rows
}
//user profile
export const findUserById = async (id) => {
   const result = await pool.query('SELECT userId,userName,email,fullName, role FROM users WHERE userId=$1',
      [id]
   )
   return result.rows[0]
}
//add user
export const insertUser = async (username, eamil, fullname, role, hashedPassword) => {
   const result = await pool.query('INSERT INTO users(username,email,fullname,role,password)VALUES($1,$2,$3,$4,$5)RETURNING userid,username,email,fullname,role',
      [username, eamil, fullname, role, hashedPassword]
   )
   return result.rows[0]
}

//update user 
export const updateUserById = async (id, fullname, email, role, hashedPassword) => {
   const result = await pool.query(
      'UPDATE users SET fullname=COALESCE($1, fullname),email=COALESCE($2, email),role=COALESCE($3,role),password=COALESCE($4,password) WHERE  userId=$5 RETURNING userid,username,email,fullname,role',//just the value for editing
      [fullname, email, role, hashedPassword, id]
   )
   return result.rows[0]
}
//delete user
export const deleteUserById = async (id) => {
   const result = await pool.query(
      'DELETE FROM users WHERE userId=$1 RETURNING userid,username,email,fullname,role',
      [id]
   )
   return result.rows[0]
}

//find the user by email & password hash for login purposes
export const findUserForLogin=async(email)=>{
   const result=await pool.query(
      'SELECT * FROM users WHERE email=$1',
      [email]
   )
   return result.rows[0]
}