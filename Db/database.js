//THE CONNECTION POOL (connects app to postgres)
import pg from 'pg'
import dotenv from  'dotenv'
import chalk from 'chalk'

dotenv.config()
//to get the value for host ask the ruuning program(process) for it environment variables(env) and pick the one named DB_HOST
const Pool=pg.Pool // {Pool}
const pool=new Pool({
host: process.env.DB_HOST,//localhost
user:process.env.DB_USER,//postgres
port:process.env.DB_PORT,//postgres port
password:process.env.DB_PASSWORD,//postgres autentication
database:process.env.DB_NAME//database from postgres
})

//success
pool.on('connect',()=>{
    console.log(chalk.bgCyan('Database connected successfully'))
})
pool.on('error',(err)=>{
    console.log(chalk.bgRed(`Database connection failed: ${err.message}`))
})
/**
 * //TRYING TO ESTABLISH CONNECTION WITH POOL//
 * pool.query sends a question to postgres *1st forced connection *
 * SELECT NOW() is the questioon asking what is the time rn
 */
pool.query('SELECT NOW()').catch((err)=>{
    console.log(chalk.bgRed(`Database connection failed: ${err.message || err.code}`))
})

export default pool     