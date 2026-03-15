import {Request, Response, NextFunction} from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'
import pool from '../db/db'
import ENV_VARIABLES from '../config/config'
export type RequestExtend = Request & {
    user?:{
        [key: string] : string
    }
}
export const protectedMiddleware = async (req:RequestExtend, res:Response, next:NextFunction) => {
    try{
        const token = req.cookies.token
        if(!token){
            res.status(401).json({message: 'Not authorized, no token'})
            return
        }
        const decoded = jwt.verify(token,ENV_VARIABLES.jwtSecret as string) as JwtPayload

        const user = await pool.query("SELECT id, username, email, FROM users WHERE id = $1", [decoded.user.id])
        if(user.rows.length === 0){
            res.status(401).json({message: 'User not found'})
            return
        }
        req.user = user.rows[0]
        next()

    }catch(e){
        console.error(e)
        res.status(401).json({message: "Not authorized, token failed"})
    }
}
