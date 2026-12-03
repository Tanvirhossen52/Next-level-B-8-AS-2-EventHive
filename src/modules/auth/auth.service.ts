import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { Iuser } from "./auth.interface";
import  jwt, { type SignOptions } from "jsonwebtoken";
import config from "../../config/env";
import  AppError  from "../../middleware/error.middleware";



const  createUserIntoDB = async(payload:Iuser)=>{
     const {name,email,password,role} = payload;
if (!name || !email || !password) {
    throw new AppError("Name, email, and password are required", 400);
  }
     const hashPassword = await bcrypt.hash(password,10)
          const normalizedRole = role ?? "attendee";
           if (!["attendee", "organizer"].includes(normalizedRole)) {
     throw new AppError("Invalid role. Must be attendee or organizer",400);
}

     const result = await pool.query(
  /*sql*/`
    INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, role, created_at, updated_at
  `,
  [name, email, hashPassword, normalizedRole]
);

return result.rows[0];
 }

 const userLoginIntoDB=async (email:string,password:string) => {

     if (!email || !password) {
    throw new AppError("email, and password are required", 400);
  }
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