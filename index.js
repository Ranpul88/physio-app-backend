import express from 'express'
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import patientRouter from './router/patientRouter.js';
import doctorRoutor from './router/doctorRoutor.js';
import physioTherapistRouter from './router/physioTherapistRouter.js';
import adminRouter from './router/adminRouter.js';
import massageTherapistRouter from './router/massageTherapistRouter.js';
import dotenv from 'dotenv';
import cors from 'cors';
import userRouter from './router/userRouter.js';

dotenv.config();

const uri = process.env.MONGO_URI

mongoose.connect(uri)
    .then(() => {
        console.log("Connected to MongoDB")
    })

const app = express()

app.use(cors())
app.use(express.json())
app.use((req, res, next)=>{
    const authorizationHeader = req.header("Authorization")

    if(authorizationHeader != null){
        const token = authorizationHeader.replace("Bearer ", "")
        try {
            jwt.verify(token, process.env.JWT_SECRET, (Error, content)=>{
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

app.use('/api/users', userRouter)
app.use('/api/admins', adminRouter)
app.use('/api/doctors', doctorRoutor)
app.use('/api/physiotherapists', physioTherapistRouter)
app.use('/api/patients', patientRouter)
app.use('/api/massagetherapists', massageTherapistRouter)

app.listen(5000, ()=>{
    console.log("Server is running")
})