import Admin from "../model/Admin.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from 'dotenv';

dotenv.config();

export function createAdmin(req, res){
    try {
        const data = req.body

        const hashedPassword = bcrypt.hashSync(data.password, 10)

        const admin = new Admin({
            email: data.email,
            password: hashedPassword,
            firstName: data.firstName,
            lastName: data.lastName,
            role: data.role
        })

        admin.save()
            .then(()=>{
                res.json({
                    message: "Admin created successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error creating admin",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error creating admin",
            error: error.message
        })
    }
}

export function adminLogin(req, res){
    const { email, password } = req.body

    try {
        Admin.find({ email: email })
            .then((users)=>{
                if(users[0] == null){
                    res.status(404).json({
                        message: "User not found"
                    })
                }else{
                    const user = users[0]
                    const isPasswordValid = bcrypt.compareSync(password, user.password)

                    if(isPasswordValid){
                        const payload = {
                            email: user.email,
                            role: user.role,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            isEmailVerified: user.isEmailVerified
                        }

                        const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "150h"})

                        res.json({
                            message: "Login successful",
                            token: token
                        })
                    }else{
                        res.status(401).json({
                            message: "Invalid password"
                        })
                    }
                }
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error logging in",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error logging in",
            error: error.message
        })
    }
}

export function isAdmin(req){
    if(req.user == null){
        return false
    }

    if(req.user.role !== "admin"){
        return false
    }

    return true
}