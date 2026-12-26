//ALWAYS UPDATE THIS FILE WHEN YOU CREATE A NEW ROUTE OR CONTROLLER
import 'dotenv/config' //loads .env into process.env
import express from 'express'
import chalk from 'chalk'       
import './Db/database.js' //importing the pool file
//update routes 
import userRoute from './Routes/userRoute.js'
import productRoutes from './Routes/productRoutes.js'
import categoryRoutes from './Routes/categoryRoutes.js'
import reviewRoutes from'./Routes/reviewRoutes.js'
import cartRoutes from './Routes/cartRoutes.js'
import cartItemsRoutes from './Routes/cartItemsRoutes.js'
import orderRoutes from './Routes/orderRoutes.js'
import authRoutes from './Routes/authRoutes.js'
const app = express()
  
app.use(express.json())//middleware

//update
app.use('/user', userRoute) 
app.use('/product', productRoutes) 
app.use('/category', categoryRoutes)  
app.use('/reviews',reviewRoutes)
app.use('/cart',cartRoutes)
app.use('/cart-items',cartItemsRoutes)
app.use('/order', orderRoutes)
app.use('/auth',authRoutes)

//endpoints
app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

//create a server
const port=process.env.PORT
app.listen(port,()=>console.log(chalk.cyanBright(`server is running on http://localhost:${port}`)))

//console.log(process.env.JWT_SECRET?'secret loaded':'secret missing')  
