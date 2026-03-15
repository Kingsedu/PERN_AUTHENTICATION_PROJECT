import {Pool} from 'pg'
import ENV_VARIABLES from '../config/config'


const pool = new Pool({
    host: ENV_VARIABLES.host,
    port: (ENV_VARIABLES.dataBasePort),
    database: ENV_VARIABLES.databaseName,
    user: ENV_VARIABLES.databaseUser,
    password: ENV_VARIABLES.password as string
})
// const pool = new Pool({
//   host: 'localhost',
//   port: 5432,
//   database: 'pern_quth',
//   user: 'postgres',
//   password: 'Kingsley8740!#',
// });
pool.on("connect",()=> {
    console.log("connected to the database")
})

pool.on("error", (err)=> {
    console.error("Database error", err)
})

export default pool