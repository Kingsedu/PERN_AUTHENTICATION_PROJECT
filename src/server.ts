import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import ENV_VARIABLES from './config/config'
import {rateLimit} from 'express-rate-limit'
import router from './routes/user.routes'
import pool from './db/db'
const port = ENV_VARIABLES.port
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    message: "Too many request"
})
const app = express()
app.use(express.json())
app.use(cors())
app.use(helmet())
app.use(cookieParser())
app.use(limiter)

app.get("/check", (req, res) => {
    res.status(200).
    json({message: 'successful', riz: 'person way cook indomie, go think say persay way the cook beans la'})
})

console.log('connected')
// console.log(ENV_VARIABLES)
app.use('/api/v1', router)
const startDataBaseAndServer = async () => {
    try{
    await pool.query("SELECT 1")
    console.log("Database connected successfully")
    app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
})
    }catch(e){
console.error('database connection failed', e)
    }

}
startDataBaseAndServer()