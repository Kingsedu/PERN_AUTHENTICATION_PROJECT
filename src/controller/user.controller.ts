import express, {Request, Response} from 'express'
import pool from '../db/db'
import bcrypt from 'bcryptjs'
import { generateToken, cookieOptions } from '../utilies/utilites'
import { RequestExtend } from '../middleware/user.middleware'
export const registerUser = async (req:Request, res:Response) => {
    const { name, email, password } = req.body
    if(!name || !email || !password){
        res.status(404).json({message: 'Please provide all required fields'})
        return
    }
    const userExits = await pool.query('SELECT * FROM users WHERE email = $1',[email]);
    if(userExits.rows.length > 0){
        res.status(404).json({message: 'User already exits'})
        return
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await pool.query('  INSERT INTO users (name, email, password) VALUES($1, $2, $3) RETURNING id, name, email', 
        [name, email, hashedPassword])
    const user = newUser.rows[0]
    const userTokenData = {
        id: user.id,
        name: user.name,
        email: user.email
    }

    const token = generateToken(userTokenData)

    res.cookie('token', token, cookieOptions )

    return  res.status(201).json({user: userTokenData})
}

export const loginUser  = async(req:Request, res: Response) => {
    const {email, password} = req.body;
    if(!email || !password){
        res.status(400).json({message: 'Please provide all required fields'})
        return
    }
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email])
    if(user.rowCount !== 1){
        res.status(400).json({message: 'invalid credentials'})
        return
    }
    const userData = user.rows[0]
    const userTokenData = {
        id: userData.id,
        name: userData.name,
        email: userData.email
    }
    const isMatch = await bcrypt.compare(password, userData.password)

    if(!isMatch){
        res.status(400).json({message: 'invalid credentials'})
        return
    }
    const token = generateToken(userTokenData)

    res.cookie('token', token, cookieOptions)

    res.status(200).json({userTokenData})
    return
}


export const getUserProfile = async(req:RequestExtend, res:Response) => {
    const { user } = req
    if(!user){
        res.status(400).json({message: "Invalid User"})
        return
    }
    const userData = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [user.id])
    if(!userData){
        res.status(400).json({message: "User not available"})
        return
    }
    
    res.status(200).json({
        user:userData.rows[0]
    })
    return
}


export const logOut = async(req:Request, res: Response) => {
    res.cookie('token','', {...cookieOptions, maxAge: 1})
    res.send({message: 'Logged out successfully'})
}

/**
 * {
  rows: [
    { id: 1, email: "test@mail.com", username: "test" }
  ],
  rowCount: 1
}
 * 
 */