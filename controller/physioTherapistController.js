import PhysioTherapist from "../model/physioTherapist.js"
import { isDoctor } from "./doctorController.js"
import { isAdmin } from "./adminController.js"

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