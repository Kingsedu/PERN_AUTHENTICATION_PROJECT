import dotenv from 'dotenv'

dotenv.config()

const ENV_VARIABLES = {
    password : process.env.DB_PASSWORD,
    port : Number(process.env.PORT) || 5001,
    host: process.env.DB_HOST,
    databaseUser: process.env.DB_USER,
    client_url : process.env.CLIENT_URL,
    databaseName: process.env.DB_NAME,
    jwtSecret: process.env.JWT_SECRET,
    dataBasePort: Number(process.env.DB_PORT)
}

export default ENV_VARIABLES

