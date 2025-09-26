import mongoose from "mongoose";

const massageTherapistSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    massagetherapistID: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        default: "massageTherapist"
    },
    isEmailVerified: {
        type: Boolean,
        default: true
    },
    active: {
        type: Boolean,
        default: true
    }
})

const MassageTherapist = mongoose.model("MassageTherapist", massageTherapistSchema)

export default MassageTherapist