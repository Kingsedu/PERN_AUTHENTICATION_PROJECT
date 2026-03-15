import dotenv from 'dotenv'

dotenv.config()

const ENV_VARIABLES = {
    password : process.env.DB_PASSWORD,
    port : process.env.PORT || 5001,
    host: process.env.HOST,
    databaseUser: process.env.DB_USER,
    client_url : process.env.CLIENT_URL,
    databaseName: process.env.DB_NAME,
    jwtSecret: process.env.JWT_SECRET,
    dataBasePort: process.env.DB_PORT
}

export default ENV_VARIABLES

// PORT=5000
// DB_HOST=localhost
// DB_PORT=5432
// DB_USER=postgres
// DB_NAME=pern_auth
// DB_PASSWORD='Chinedu8740!#'
// JWT_SECRET=1123344567788
// CLIENT_URL=http://localhost:5173