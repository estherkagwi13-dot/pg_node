import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import {findUserForLogin} from '../models/userModel.js'

export const loginUser=async(email,password)=>{
    const user=await findUserForLogin(email)
    if(!user||!user.password){
        return null
    }
    const match=await bcrypt.compare(password, user.password)
    if(!match){
        return null
    }
    const token=jwt.sign(
        {userid:user.userid,role:user.role},
        process.env.JWT_SECRET,
        {expiresIn:'1hr'}
    )
    return {
        token,
        user:{
            userid:user.userid,
            username:user.username,
            fullname:user.fullname,
            email:user.email,
            role:user.role
        }
    }
}