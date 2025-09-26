import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
        unique: true
    },
    password : {
        type: String,
        required: true
    },
    doctorID : {
        type: String,
        required: true,
        unique: true
    },
    firstName : {
        type: String,
        required: true
    },
    lastName : {
        type: String,
        required: true
    },
    role : {
        type: String,
        default: "Doctor"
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

const Doctor = mongoose.model("Doctor", doctorSchema)

export default Doctor