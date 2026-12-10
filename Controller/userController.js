import pool from '../Db/database.js'

//get all users 
export const getAllUsers = async (req, res) => {
    const result = await pool.query('SELECT * FROM users')
    return res.json(result.rows)
}

//get user profile
export const getUserProfile = async (req, res) => {
    const id = req.params.id
    try {
        const result = await pool.query('SELECT * FROM users WHERE userId=$1', [id])
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found!' })
        }
        return res.json(result.rows[0])
    } catch (err) {
        return res.status(404).json({ error: 'Invalid user Id!' })
    }
}


//get by role
export const getUserByRole = async (req, res) => {
    const role = req.params.role
    const result = await pool.query('SELECT * FROM users WHERE role=$1', [role])
    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'No users with that role!' })
    }
    return res.json(result.rows)
}

//add a new user
export const addUser = async (req, res) => {
    const { username, email, fullname, role } = req.body
    if (!username || !email || !fullname || !role) {
        return res.status(400).json({ error: 'All fields are required!' })
    }
    const result = await pool.query(
        'INSERT INTO users(username,email,fullname,role)VALUES($1,$2,$3,$4)RETURNING *',
        [username, email, fullname, role]
    )

    return res.status(201).json({
        message: 'New user added successfully!',
        user:result.rows[0]
    })   
}

//update a user//   debug and test 
export const updateUser = async (req, res) => {
    const id = req.params.id
    const { newFullname, newEmail, newRole} = req.body
    const result = await pool.query(
        'UPDATE users SET fullname=$1, email=$2, role=$3 WHERE userId=$4 RETURNING *',
        [newFullname,newEmail,newRole,id]
    )
    if (result.rows.length===0) {
        return res.status(404).json({ error: 'User not found' })
    }
    return res.json(result.rows[0])
}

//deleting a user
export const deleteUser = async(req, res) => {
    const userId = req.params.id
    const result=await pool.query(
        'DELETE FROM users WHERE userId=$1 RETURNING *',
        [userId]
    )
    
    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User does not exist!!' })
    }

    return res.json({
        message: 'User Deleted Successfully!',
        user: result.rows[0]
    })
}