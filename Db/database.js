//Creating our connection pool 
import pg from 'pg'
import dotenv from  'dotenv'
import chalk from 'chalk'

dotenv.config()
//to get the value for host ask the ruuning program(process) for it environment variables(env) and pick the one named DB_HOST
const {Pool}=pg
const pool=new Pool({
host: process.env.DB_HOST,
user:process.env.DB_USER,
port:process.env.DB_PORT,
password:process.env.DB_PASSWORD,
database:process.env.DB_NAME
})

//success
pool.on('connect',()=>{
    console.log(chalk.bgCyan('Database connected successfully'))
})
pool.on('error',(err)=>{
    console.log(chalk.bgRed(`Database connection failed:, ${err.message}`))
})
pool.query('SELECT NOW()')

export default pool   