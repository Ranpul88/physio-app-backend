import MassageTherapist from "../model/MassageTherapist.js"
import { isAdmin } from "./adminController.js"
import { isDoctor } from "./doctorController.js"
import { isPhysiotherapist } from "./physioTherapistController.js"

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