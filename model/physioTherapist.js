import mongoose from "mongoose";

const physioTherapistSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
        unique: true
    },
    password : {
        type: String,
        required: true
    },
    physiotherapistID : {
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
        default: "physiotherapist"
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

const PhysioTherapist = mongoose.model("PhysioTherapist", physioTherapistSchema)

export default PhysioTherapist