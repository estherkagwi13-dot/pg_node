import {loginUser} from '../services/authService.js'

export const login =async(req,res)=>{
    const{email,password}=req.body
    if(!email||!password){
        return res.status(400).json({error:'email and passowrd are required!!'})
    }
    try {
        const result=await loginUser(email,password)
        if(!result){
            return res.status(401).json({error:'Invalid email or password!!'})
        }
        return res.json({
            message:'Login Successful!!',
            token:result.token,
            user:result.user
        })
    } catch (err) {
        return res.status(500).json({error:'Something went wrong!!'})
    }
}