import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { Iuser } from "./auth.interface";
import  jwt, { type SignOptions } from "jsonwebtoken";
import config from "../../config/env";
import  AppError  from "../../middleware/error.middleware";



const  createUserIntoDB = async(payload:Iuser)=>{
     const {name,email,password,role} = payload;

     const hashPassword = await bcrypt.hash(password,10)
      const result = await pool.query(`
    INSERT INTO users(name,email,password,role)
    VALUES ($1,$2,$3,COALESCE($4, 'attendee')) RETURNING *
    `,[name,email,hashPassword,role??null])
     delete result.rows[0].password
    return result.rows[0]
 }

 const userLoginIntoDB=async (email:string,password:string) => {
    const exsitsUser = await pool.query(`
         SELECT * FROM users
            WHERE email = $1 
        
        `,[email])

        const user = exsitsUser.rows[0]

        if (!user) {
             throw new AppError("invalid email or password",401)
            
        }
        
        const matchPassword = await bcrypt.compare(password,user.password)
        if (!matchPassword) {
             throw new AppError("invalid email or password",401)
            
        }

        
        const jwtPayload ={
    id:user.id,
    role:user.role,
}

        const  token =jwt.sign(jwtPayload,config.jwt_secret,{expiresIn:config.jwt_expires_in})
        

 delete user.password 
 delete user.created_at
 delete user.updated_at
 
 return {token,user}
 }
 

 export const authService ={
    createUserIntoDB,
    userLoginIntoDB,
 }