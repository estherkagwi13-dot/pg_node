import express from 'express'
import { getAllUsers, getUserProfile, getUserByRole, addUser, updateUser, deleteUser } from '../Controller/userController.js'
const route = express.Router()

//endpoints
route.get('/all-users', getAllUsers)
route.get('/:id', getUserProfile)
route.get('/role/:role', getUserByRole)
route.post('/add-user', addUser)
route.put('/update/:id', updateUser)
route.delete('/delete/:id', deleteUser)

export default route