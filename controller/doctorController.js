import Doctor from "../model/doctor.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { isAdmin } from "./adminController.js";
import dotenv from 'dotenv';

dotenv.config();

export function createDoctor(req, res){

    const data = req.body

    const hashedPassword = bcrypt.hashSync(data.password, 10)

    const doctor = new Doctor({
        email: data.email,
        password: hashedPassword,
        doctorID: data.doctorID,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role
    })
    
    doctor.save()
        .then(()=>{
            res.json({
                message: "Doctor created successfully"
            })
        })
        .catch((error)=>{
            res.status(500).json({
                message: "Error creating doctor",
                error: error.message
            })
        })
}

export function doctorLogin(req, res){
    const { email, password } = req.body
        
    try {
        Doctor.find({ email: email })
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
                            doctorId: user.doctorID,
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

export function getAllDoctors(req, res){
    try {
        if(!isAdmin(req)){
                res.status(403).json({
                message: "Access denied"
            })

            return
        }

        Doctor.find()
            .then((doctors)=>{
                res.json(doctors)
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching doctors",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error fetching doctors",
            error: error.message
        })
    }
}

export function getDoctors(req, res){
    try {
        if(!isAdmin(req)){
            res.status(403).json({
                message: "Access denied"
            })
            return            
        }

        Doctor.find({ active: true })
            .then((doctors)=>{
                res.json(doctors)
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching doctors",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error fetching doctors",
            error: error.message
        })
    }
}

export function updateDoctor(req, res){
    
    if(!isAdmin(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return            
    }
    
    const doctorId = req.params.doctorID

    try {
        Doctor.updateOne({doctorID: doctorId}, req.body)
            .then((users)=>{
                if(users.matchedCount === 0){
                    res.status(404).json({
                        message: "Doctor not found"
                    })
                    return
                }

                res.json({
                    message: "Doctor updated successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error updating doctor",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error updating doctor",
            error: error.message
        })
    }
}

export function deleteDoctor(req, res){
    const doctorId = req.params.doctorID

    try {
        if(!isAdmin(req)){
            res.status(403).json({
                message: "Access denied"
            })
            return            
        }

        Doctor.deleteOne({doctorID: doctorId})
            .then((users)=>{
                if(users.deletedCount === 0){
                    res.status(404).json({
                        message: "Doctor not found"
                    })
                    return
                }

                res.json({
                    message: "Doctor deleted successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error deleting doctor",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error deleting doctor",
            error: error.message
        })
    }
}

export function isDoctor(req){
    if(req.user == null){
        return false
    }

    if(req.user.role != "Doctor"){
        return false
    }

    return true
}

