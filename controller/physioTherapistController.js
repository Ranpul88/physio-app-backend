import PhysioTherapist from "../model/physioTherapist.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { isDoctor } from "./doctorController.js"
import { isAdmin } from "./adminController.js"
import dotenv from 'dotenv';

dotenv.config()

export function createPhysiotherapist(req, res){
    try {
        const data = req.body

        const hashedPassword = bcrypt.hashSync(data.password, 10)

        const physiotherapist = new PhysioTherapist({
            email: data.email,
            password: hashedPassword,
            physiotherapistID: data.physiotherapistID,
            firstName: data.firstName,
            lastName: data.lastName,
            role: data.role
        })

        physiotherapist.save()
            .then(()=>{
                res.json({
                    message: "Physiotherapist created successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error creating physiotherapist",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error creating physiotherapist",
            error: error.message
        })
    }
}

export function physiotherapistLogin(req, res){
    const { email, password } = req.body

    try {
        PhysioTherapist.find({ email: email })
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
                            physiotherapistId: user.physiotherapistID,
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

export function getAllPhysiotherapists(req, res){
    try {
        if(!isAdmin(req)){
            res.status(403).json({
                message: "Access denied"
            })
            return
        }

        PhysioTherapist.find()
            .then((physiotherapists)=>{
                res.json(physiotherapists)
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching physiotherapists",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error fetching physiotherapists",
            error: error.message
        })
    }
}

export function getPhysiotherapists(req, res){
    try {
        if(!isAdmin(req) && !isDoctor(req)){
            res.status(403).json({
                message: "Access denied"
            })
            return
        }

        PhysioTherapist.find({active: true})
            .then((physiotherapists)=>{
                res.json(physiotherapists)
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching physiotherapists",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error fetching physiotherapists",
            error: error.message
        })
    }
}

export function updatePhysiotherapist(req, res){
    if(!isAdmin(req) && !isDoctor(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return
    }

    const physiotherapistId = req.params.physiotherapistID

    try {
        PhysioTherapist.updateOne({physiotherapistID: physiotherapistId}, req.body)
            .then((users)=>{
                if(users.matchedCount === 0){
                    res.status(404).json({
                        message: "Physiotherapist not found"
                    })
                    
                    return
                }
                res.json({
                    message: "Physiotherapist updated successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error updating physiotherapist",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error updating physiotherapist",
            error: error.message
        })
    }
}

export function deletePhysiotherapist(req, res){
    if(!isAdmin(req) && !isDoctor(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return
    }

    const physiotherapistID = req.params.physiotherapistID

    try {
        PhysioTherapist.deleteOne({physiotherapistID: physiotherapistID})
            .then((users)=>{
                if(users.deletedCount === 0){
                    res.status(404).json({
                        message: "Physiotherapist not found"
                    })
                    return
                }

                res.json({
                    message: "Physiotherapist deleted successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error deleting physiotherapist",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error deleting physiotherapist",
            error: error.message
        })
    }
}

export function isPhysiotherapist(req){
    if(req.user == null){
        return false
    }

    if(req.user.role != "physiotherapist"){
        return false
    }

    return true
}