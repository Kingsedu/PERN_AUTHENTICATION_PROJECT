import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import pool from "../db/db";
import ENV_VARIABLES from "../config/config";
import {CookieOptions} from 'express'
export const cookieOptions:CookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: 'strict',
     maxAge: 30 * 24 * 60 * 60 * 1000
}
type GenerateToken = <T>(user: T) => string
export const generateToken:GenerateToken = (user) => {
    return jwt.sign({user},ENV_VARIABLES.jwtSecret as string, {
        expiresIn: '30d'
    } )
}