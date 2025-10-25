import Patient from "../model/Patient.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { isDoctor } from "./doctorController.js";
import { isPhysiotherapist } from "./physioTherapistController.js";
import { isMassageTherapist } from "./masssageTherapistController.js";
import { isAdmin } from "./adminController.js";
import dotenv from 'dotenv';

dotenv.config();

// export function createPatient(req, res){
//     try {
//         const data = req.body

//         const hashedPassword = bcrypt.hashSync(data.password, 10)

//         const patient = new Patient({
//             email: data.email,
//             password: hashedPassword,
//             patientID: data.patientID,
//             firstName: data.firstName,
//             lastName: data.lastName,
//             role: data.role
//         })

//         patient.save()
//             .then(()=>{
//                 res.json({
//                     message: "User created successfully"
//                 })
//             })
//             .catch((error)=>{
//                 res.status(500).json({
//                     message: "Error creating user",
//                     error: error.message
//                 })
//             })    
//     }catch(error){
//         res.status(500).json({
//             message: "Error creating user",
//             error: error.message
//         })
//     }
        
// }

// export function patientLogin(req, res){
//     try {
//         const { email, password } = req.body

//         Patient.find({ email: email })
//             .then((users)=>{
//                 if(users[0] == null){
//                     res.status(404).json({
//                         message: "User not found"
//                     })
//                 }else{
//                     const user = users[0]
//                     const isPasswordValid = bcrypt.compareSync(password, user.password)

//                     if(isPasswordValid){
//                         const payload = {
//                             email: user.email,
//                             role: user.role,
//                             patientId: user.patientID,
//                             firstName: user.firstName,
//                             lastName: user.lastName,
//                             isEmailVerified: user.isEmailVerified
//                         }

//                         const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "150h"})

//                         res.json({
//                             message: "Login successful",
//                             token: token
//                         })
//                     }else{
//                         res.status(401).json({
//                             message: "Invalid password"
//                         })
//                     }
//                 }
//             })
//             .catch((error)=>{
//                 res.status(500).json({
//                     message: "Error logging in",
//                     error: error.message
//                 })
//             })    
//     }catch(error){
//         res.status(500).json({
//             message: "Error logging in",
//             error: error.message
//         })
//     }
    
// }
export function getAllPatients(req, res){
    try {
        if(!isAdmin(req) && !isDoctor(req)){
            res.status(403).json({
                message: "Access denied"
            })
        }else{
            Patient.find()
                .then((patients)=>{
                    res.json(patients)
                })
                .catch((error)=>{
                    res.status(500).json({
                        message: "Error fetching patients",
                        error: error.message
                    })
                })
        }    
    } catch (error) {
        res.status(500).json({
            message: "Error fetching patients",
            error: error.message
        })    
    }
    
}

export function getPatients(req, res){
    try {
        if(!isAdmin(req) && !isDoctor(req) && !isPhysiotherapist(req)){
            res.status(403).json({
                message: "Access denied"
            })
        }else{
            Patient.find({active: true})
                .then((patients)=>{
                    if(patients[0] == null){
                        res.json({
                            message: "No patients found"
                        })
                    }else{
                        res.json(patients)
                    }
                })

    }    
    } catch (error) {
        res.status(500).json({
            message: "Error fetching patients",
            error: error.message
        })
    }
    
}

export function getPatientMassage(req, res){
    try {
        if(!isAdmin(req) && !isDoctor(req) && !isPhysiotherapist(req) && !isMassageTherapist(req)){
            res.status(403).json({
                message: "Access denied"
            })
        }else{
            Patient.find({massage: true})
                .then((patients)=>{
                    if(patients[0] == null){
                        res.json({
                            message: "No patients found"
                        })
                    }else{
                        res.json(patients)
                    }
                })
        }    
    } catch (error) {
        res.status(500).json({
            message: "Error fetching patients",
            error: error.message
        })   
    }
        
}

export function updatePatient(req, res){
    if(!isAdmin(req) && !isDoctor(req) && !isPhysiotherapist(req)){
        res.status(403).json({
            message: "Access denied"
        })

        return
    }

    const patientId = req.params.patientId;

    try {
        Patient.updateOne({patientId: patientId}, req.body)
            .then(()=>{
                res.json({
                    message: "Patient updated successfully."
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error updating patient.",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error updating patient.",
            error: error.message
        })
    }
}

export function deletePatient(req, res){
    if(!isAdmin(req) && !isDoctor(req)){
        res.status(403).json({
            message: "Access denied"
        })

        return
    }

    const patientId = req.params.patientId;

    try {
        Patient.deleteOne({patientId: patientId})
            .then(()=>{
                res.json({
                    message: "Patient deleted successfully."
                })
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error deleting patient.",
                    error: error.message
                })
            })
    } catch (error) {
        res.status(500).json({
            message: "Error deleting patient.",
            error: error.message
        })
    }
}

export function getPatientByID(req, res){
    const patientId = req.params.patientId;

    try {
        Patient.findOne({patientId: patientId})
            .then((patient)=>{
                if(patient === null){
                    res.json({
                        message: "No patient found"
                    })
                }else{

                    if(patient.active){
                        res.json(patient)
                    }else{
                        if(isAdmin(req) || isDoctor(req)){
                            res.json(patient)
                        }
                    }
                }
            })
            .catch((error)=>{
                res.status(500).json({
                    message: "Error fetching patient.",
                    error: error.message
                })
            })
    }
    catch (error) {
        res.status(500).json({
            message: "Error fetching patient.",
            error: error.message
        })
    }
}