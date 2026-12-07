import database from '../Db/database.js'
const users = database.users
let nextId = Math.max(...users.map((u) => u.id)) + 1
//get all users 
export const getAllUsers = (req, res) => {
    return res.json(users)
}

//get user profile
export const getUserProfile = (req, res) => {
    const id = req.params.id
    const user = users.find((u) => u.id === Number(id))
    if (!user) {
        return res.status(404).json({ error: 'User not found!' })
    }
    return res.json(user)
}

//get by role
export const getUserByRole = (req, res) => {
    const role = req.params.role
    const userByRole = users.filter((u) => u.role === role)
    if (userByRole.length === 0) {
        return res.status(404).json({ error: 'No users with that role!' })
    }
    return res.json(userByRole)
}

//add a new user
export const addUser = (req, res) => {
    const { fullname, email, role, is_active } = req.body
    if (!fullname || !email || !role || !is_active) {
        return res.status(404).json({ error: 'All fields are required!' })
    }
    const newUser = {
        id: nextId++,
        fullname,
        email,
        role,
        is_active
    }
    users.push(newUser)

    return res.status(201).json({
        message: 'New user added successfully!',
        users
    })
}

//update a user
export const updateUser = (req, res) => {
    const id = req.params.id
    const { newFullname, newEmail, newRole, is_active } = req.body
    const user = users.find((user) => user.id === Number(id))
    if (!user) {
        return res.status(404).json({ error: 'User not found' })
    }
    if (newFullname) {
        user.fullname = newFullname
    }
    if (newEmail) {
        user.email = newEmail
    }
    if (newRole) {
        user.role = newRole
    }
    if (is_active) {
        user.is_active = is_active
    }
    return res.json(users)
}

//deleting a user
export const deleteUser = (req, res) => {
    const userId = req.params.id
    const userIndex = users.findIndex((user) => user.id === Number(userId))
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User does not exist!!' })
    }
    const deleteUser = users.splice(userIndex, 1)

    return res.json({
        message: 'User Deleted Successfully!',
        user: deleteUser[0]
    })
}