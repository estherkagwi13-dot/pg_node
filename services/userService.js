import { findAllUsers } from "../models/userModel.js";

export const  listUsers=async()=>{
    const users=await findAllUsers()
    return users
}
