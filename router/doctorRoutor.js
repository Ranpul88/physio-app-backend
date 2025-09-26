import express from "express";
import { createDoctor, deleteDoctor, doctorLogin, getAllDoctors, getDoctors, updateDoctor } from "../controller/doctorController.js";

const doctorRoutor = express.Router();

doctorRoutor.post('/', createDoctor)
doctorRoutor.post('/login', doctorLogin)
doctorRoutor.get('/', getAllDoctors)
doctorRoutor.get('/active', getDoctors)
doctorRoutor.put('/:doctorID', updateDoctor)
doctorRoutor.delete('/:doctorID', deleteDoctor)

export default doctorRoutor;