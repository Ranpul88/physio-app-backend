import express from "express";
import { deleteDoctor, getAllDoctors, getDoctors, updateDoctor } from "../controller/doctorController.js";

const doctorRoutor = express.Router();

doctorRoutor.get('/', getAllDoctors)
doctorRoutor.get('/active', getDoctors)
doctorRoutor.put('/:doctorID', updateDoctor)
doctorRoutor.delete('/:doctorID', deleteDoctor)

export default doctorRoutor;