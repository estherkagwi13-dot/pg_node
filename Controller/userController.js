import pool from '../Db/database.js'
import bcrypt from 'bcrypt'
import { listUsers, listUsersByRole, getUserById, createUser, editUser,removeUser } from '../services/userService.js'


//get all users 
export const getAllUsers = async (req, res) => {
    try {
        const users = await listUsers()
        return res.json(users)

    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong!' })

    }
}


//get user profile
export const getUserProfile = async (req, res) => {
    const id = req.params.id
    try {
        const user = await getUserById(id)
        if (!user) {
            return res.status(404).json({ error: 'User Not found!!' })
        } return res.json(user)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid user Id!' })
        }
        return res.status(500).json({ error: 'Sonmething went wrong!!' })
    }
}


//get by role
export const getUserByRole = async (req, res) => {
    const role = req.params.role
    try {
        const users = await listUsersByRole(role)
        if (users.length === 0) {
            return res.status(404).json({ error: 'No users with that role!!' })
        } return res.json(users)
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

//add a new user
export const addUser = async (req, res) => {
    const { username, email, fullname, role, password } = req.body
    if (!username || !email || !fullname || !role || !password) {
        return res.status(400).json({ error: 'All fields are required!' })
    }
    try {
        const user = await createUser(username, email, fullname, role, password)
        return res.status(201).json({
            message: 'New user Added successfully!',
            user
        })
    } catch (err) {
        if (err.code === '22001') {
            return res.status(400).json({ error: 'Invalid values' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}
//update a user//   debug and test 
export const updateUser = async (req, res) => {
    const id = req.params.id
    const { newFullname, newEmail, newRole, newPassword } = req.body
    try {
        const user = await editUser(id, newFullname, newEmail, newRole, newPassword)
        if (!user) {
            return res.status(404).json({ error: 'User Not found!!' })
        }
        return res.json(user)
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid User Id!!' })
        }
        return res.status(500).json({error:'Something went wrong!!'})

    }
}

//deleting a user
export const deleteUser = async (req, res) => {
    const userId = req.params.id
    try {
        const user=await removeUser(userId)
        if(!user){
            return res.status(404).json({error:'User Does not exist!!'})
        }
        return res.json({
            message:'User Deleted Successfully!!',
            user
        })
    } catch (err) {
        if(err.code==='22P02'){
            return  res.status(400).json({error:'Invalid User Id!!'})
        }
        if(err.code==='23503'){
            return res.status(409).json({error:'This user is linked to other records!!'})
        }
        return res.status(500).json({error:'Something Went Wrong!!'})
    }
}

