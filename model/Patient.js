import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
        unique: true
    },
    password : {
        type: String,
        required: true
    },
    firstName : {
        type: String,
        required: true
    },
    lastName : {
        type: String,
        required: true
    },
    patientID : {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        default: "patient"
    },
    injurys : {
        type: [String],
        default: []
    },
    exercises : {
        type: [String],
        default: []
    },
    sets: {
        type: Number,
        default: 0
    },
    reps: {
        type: Number,
        default: 0
    },
    massage: {
        type: Boolean,
        default: false
    },
    history : {
        type:   [String],
        default: []
    },
    reports : {
        type: [String],
        default: []
    },
    isEmailVerified : {
        type: Boolean,
        default: true
    },
    active : {
        type: Boolean,
        default: true
    }
})

const Patient = mongoose.model("patient", patientSchema)

export default Patient