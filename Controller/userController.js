import pool from '../Db/database.js'
import bcrypt from 'bcrypt'

//get all users 
export const getAllUsers = async (req, res) => {
    try {
        //const result = await pool.query('SELECT * FROM users')//everything including password
        const result = await pool.query('SELECT userId, userName, email,fullName, role FROM users')
        return res.json(result.rows)
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrog!!' })
    }
}

//get user profile
export const getUserProfile = async (req, res) => {
    const id = req.params.id
    try {
        const result = await pool.query('SELECT userId,userName,email,fullName, role FROM users WHERE userId=$1', [id])
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found!' })
        }
        return res.json(result.rows[0])
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid user Id!' })
        }
        return res.status(500).json({ error: 'Something went wrong!' })
    }
}


//get by role
export const getUserByRole = async (req, res) => {
    const role = req.params.role
    try {
        const result = await pool.query('SELECT userId,userName,email,fullname,role FROM users WHERE role=$1', [role])
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No users with that role!' })
        }
        return res.json(result.rows)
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
        const hashedPassword = await bcrypt.hash(password, 10)
        const result = await pool.query(
            //  'INSERT INTO users(username,email,fullname,role,password)VALUES($1,$2,$3,$4,$5)RETURNING *',
            'INSERT INTO users(username,email,fullname,role,password)VALUES($1,$2,$3,$4,$5)RETURNING userid,username,email,fullname,role, '
            [username, email, fullname, role, hashedPassword]
        )

        return res.status(201).json({
            message: 'New user added successfully!',
            user: result.rows[0]
        })
    } catch (err) {
        if (err.code === '22001') {
            return res.status(400).json({ error: 'Invalid values!' })
        }
        return res.status(500).json({ error: 'Something went wrong!' })
    }
}
//update a user//   debug and test 
export const updateUser = async (req, res) => {
    const id = req.params.id
    const { newFullname, newEmail, newRole, newPassword } = req.body
    try {
        const hashedPassword = newPassword ? await bcrypt.hash(newPassword, 10) : null //ternary operator(*if else condition*)
        const result = await pool.query(
            // 'UPDATE users SET fullname=$1, email=$2, role=$3 WHERE userId=$4 RETURNING *',//all values needed for editing
            'UPDATE users SET fullname=COALESCE($1, fullname),email=COALESCE($2, email),role=COALESCE($3,role),password=COALESCE($4,password) WHERE  userId=$5 RETURNING userid,username,email,fullname,role',//just the value for editing
            [newFullname, newEmail, newRole, hashedPassword, id]
        )
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found' })
        }
        return res.json(result.rows[0])
    } catch (err) {
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid user Id!' })
        }
        return res.status(500).json({ error: 'Something went wrong!' })
    }
}

//deleting a user
export const deleteUser = async (req, res) => {
    const userId = req.params.id
    try {
        const result = await pool.query(
            'DELETE FROM users WHERE userId=$1 RETURNING userid,username,email,fullname,role',
            [userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User does not exist!!' })
        }

        return res.json({
            message: 'User Deleted Successfully!',
            user: result.rows[0]
        })
    } catch (err) {
        if (err.code === '22P02') { //22P02 is postgress code for invalid text formart
            return res.status(400).json({ error: 'Invalid user Id!' })
        }
        if (err.code === '23503') {//23503=>foreign key violation
            return res.status(409).json({ error: 'This user is linked to other records and cant be deleted!!' })
        }
        return res.status(500).json({ error: 'Something went wrong!!' })
    }
}

