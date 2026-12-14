import prisma from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";

export const registerUserService = async(userData) => {
      const { name, email, password, role, brandName } = userData;

      const existingUser = await prisma.user.findUnique({
        where: {email}
      })

      if(existingUser) {
        const error = new Error('Cette adresse email est déjà utilisée')
        error.statutCode = 409;
        throw error;
      }
      const hashedPassword =  await bcrypt.hash(password, 10)

      try {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,

                ...(role === 'BRAND' && {
                    brand: {
                        create: {
                            name:  brandName,
                        },
                    }
                })
            },

            select: {
                id: true,
                name:true,
                role:true,
                createdAt: true,
                brand: {
                    select:{
                        id: true,
                        name: true
                    }
                }
            }
        })
        return  user

      } catch(error){
        if (error.code === 'P2002') {
            const conflictError = new Error('Cette adresse email est déjà utilisée');
            conflictError.statusCode = 409;
            throw conflictError;
        }
        throw error;
      }

}
export const loginUserService = async(userData) => {

    const {email, password} = userData

    const user = await prisma.user.findUnique({
            where:{email}
    })
    if(!user)  {
        const error =  new Error("Email ou mot de passe incorrect")
        error.statutCode = 401
        throw error;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        const error = new Error('Email ou mot de passe incorrect');
        error.statusCode = 401;
        throw error;
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    )

    const {password: _,...userWithoutPassword } = user

    return{
        user: userWithoutPassword,
        token
    }

      try {
        return  user
      } catch(error){
        if (error) {
           
        }
        throw error;
      }

}