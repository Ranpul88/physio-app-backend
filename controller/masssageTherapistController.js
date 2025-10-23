import MassageTherapist from "../model/MassageTherapist.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { isAdmin } from "./adminController.js"
import { isDoctor } from "./doctorController.js"
import { isPhysiotherapist } from "./physioTherapistController.js"
import dotenv from 'dotenv';

dotenv.config()

export function createMassageTherapist(req, res){
    const data = req.body

    const hashedPassword = bcrypt.hashSync(data.password, 10)

    const massageTherapist = new MassageTherapist({
        email: data.email,
        password: hashedPassword,
        massagetherapistID: data.massagetherapistID,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role
    })

    try {
        massageTherapist.save()
            .then(()=>{
                res.json({
                    message: "Massage Therapist created successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error creating massage therapist",
                    error: error.message
                })
            })    
    } catch (error) {
        res.status(500).json({
            message: "Error creating massage therapist",
            error: error.message
        })
    }
    
}

export function massageTherapistLogin(req, res){
    const { email, password } = req.body

    try {
        MassageTherapist.find({ email: email })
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
                            massagetherapistId: user.massagetherapistID,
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

export function getAllMassageTherapists(req, res){
    if(!isAdmin(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return
    }

    try {
        MassageTherapist.find()
            .then((massageTherapists)=>{
                res.json(massageTherapists)
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching massage therapists",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error fetching massage therapists",
            error: error.message
        })
    }
}

export function getMassageTherapists(req, res){
    if(!isAdmin(req) && !isDoctor(req) && !isPhysiotherapist(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return
    }

    try {
        MassageTherapist.find({active: true})
            .then((massageTherapists)=>{
                res.json(massageTherapists)
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching massage therapists",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error fetching massage therapists",
            error: error.message
        })
    }
}

export function updateMassageTherapist(req, res){
    if(!isAdmin(req) && !isDoctor(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return
    }

    const massagetherapistID = req.params.massagetherapistID

    try {
        MassageTherapist.updateOne({massagetherapistID: massagetherapistID}, req.body)
            .then((users)=>{
                if(users.matchedCount === 0){
                    res.status(404).json({
                        message: "Massage Therapist not found"
                    })

                    return
                }

                res.json({
                    message: "Massage Therapist updated successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error updating massage therapist",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error updating massage therapist",
            error: error.message
        })
    }
}

export function deleteMassageTherapist(req, res){
    if(!isAdmin(req) && !isDoctor(req)){
        res.status(403).json({
            message: "Access denied"
        })
        return
    }

    const massagetherapistID = req.params.massagetherapistID

    try {
        MassageTherapist.deleteOne({massagetherapistID: massagetherapistID})
            .then((users)=>{
                if(users.deletedCount === 0){
                    res.status(404).json({
                        message: "Massage Therapist not found"
                    })

                    return
                }

                res.json({
                    message: "Massage Therapist deleted successfully"
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error deleting massage therapist",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error deleting massage therapist",
            error: error.message
        })
    }
}

export function isMassageTherapist(req){
    if(req.user == null){
        return false
    }

    if(req.user.role != "massageTherapist"){
        return false
    }

    return true
}