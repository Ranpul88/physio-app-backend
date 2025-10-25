import User from "../model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';

dotenv.config();

export function createUser(req, res){
    const data = req.body;

    const hashedPassword = bcrypt.hashSync(data.password, 10);

    const user = new User({
        email: data.email,
        password: hashedPassword,
        userID: data.userID,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role
    });

    user.save()
        .then(()=>{
            res.json({
                message: "User created successfully"
            });
        })
        .catch((error)=>{
            res.status(500).json({
                message: "Error creating user",
                error: error.message
            });
        });
}

export function userLogin(req, res){
    const { email, password } = req.body

    try {
        User.find({ email: email })
            .then((users)=>{
                if(users[0] == null){
                    res.status(404).json({
                        message: "User not found"
                    });
                }else{
                    const user = users[0];
                    const isPasswordValid = bcrypt.compareSync(password, user.password)

                    if(isPasswordValid){
                        const payload = {
                            email: user.email,
                            userId: user.userID,
                            role: user.role,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            isEmailVerified: user.isEmailVerified
                        }

                        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

                        res.json({
                            message: "Login successful",
                            token: token,
                            role: user.role
                        });
                    }else{
                        res.status(401).json({
                            message: "Invalid password"
                        });
                    }
                }
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error logging in",
                    error: error.message
                });
            });
    } catch (error) {
        res.status(500).json({
            message: "Error logging in",
            error: error.message
        });
    }

}
