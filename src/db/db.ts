import {Pool} from 'pg'
import ENV_VARIABLES from '../config/config'

const pool = new Pool({
    host: ENV_VARIABLES.host,
    port: Number(ENV_VARIABLES.dataBasePort),
    database: ENV_VARIABLES.databaseName,
    user: ENV_VARIABLES.databaseUser,
    password: ENV_VARIABLES.password
})

pool.on("connect",()=> {
    console.log("connected to the database")
})

pool.on("error", (err)=> {
    console.error("Database error", err)
})

export default pool