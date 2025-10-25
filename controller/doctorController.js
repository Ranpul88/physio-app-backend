import Doctor from "../model/doctor.js"
import { isAdmin } from "./adminController.js";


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

