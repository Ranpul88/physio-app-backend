import express from 'express'
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import patientRouter from './router/patientRouter.js';
import doctorRoutor from './router/doctorRoutor.js';
import physioTherapistRouter from './router/physioTherapistRouter.js';
import adminRouter from './router/adminRouter.js';
import massageTherapistRouter from './router/massageTherapistRouter.js';

const uri = "mongodb://localhost:27017/physio";

mongoose.connect(uri)
    .then(() => {
        console.log("Connected to MongoDB")
    })

const app = express()

app.use(express.json())
app.use((req, res, next)=>{
    const authorizationHeader = req.header("Authorization")

    if(authorizationHeader != null){
        const token = authorizationHeader.replace("Bearer ", "")
        try {
            jwt.verify(token, "secretKey88$2025", (Error, content)=>{
                if(content!= null){
                    req.user = content
                    next()
                }else{
                    res.json({
                        message: "Invalid token"
                    })
                }
            })
        } catch (error) {
            res.json({
                message: "Invalid token"
            })
        }
    }else{
        next()
    }
})

app.use('/admins', adminRouter)
app.use('/doctors', doctorRoutor)
app.use('/physiotherapists', physioTherapistRouter)
app.use('/patients', patientRouter)
app.use('/massagetherapists', massageTherapistRouter)

app.listen(5000, ()=>{
    console.log("Server is running")
})