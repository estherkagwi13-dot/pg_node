//ALWAYS UPDATE THIS FILE WHEN YOU CREATE A NEW ROUTE OR CONTROLLER
import 'dotenv/config'
import express from 'express'
import chalk from 'chalk'    
import './Db/database.js'
//update routes 
/*
import userRoute from './Routes/userRoute.js'
import productRoutes from './Routes/productRoutes.js'
import categoryRoutes from './Routes/categoryRoutes.js'
import orderRoutes from './Routes/orderRoutes.js'
*/
const app = express()
  
app.use(express.json())//middleware

//update
/*
app.use('/user', userRoute)  
app.use('/product', productRoutes)
app.use('/category', categoryRoutes)  
app.use('/order', orderRoutes)
*/
//endpoints
app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})
/* testing the server
app.get('/all',(req, res)=>{
    res.json(users)
})
*/
//create a server
const port=process.env.PORT
app.listen(port,()=>console.log(chalk.cyanBright(`server is running on http://localhost${port}`)))
/**BEFORE
app.listen(3003, () => {
    console.log(chalk.magenta('server is running on http://localhost:3003'))
})    
    */
