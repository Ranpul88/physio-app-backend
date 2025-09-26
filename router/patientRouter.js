import express from "express";
import { createPatient, deletePatient, getAllPatients, getPatientByID, getPatientMassage, getPatients, patientLogin, updatePatient } from "../controller/patientController.js";

const patientRouter = express.Router();

patientRouter.get('/', getAllPatients)
patientRouter.get('/active', getPatients)
patientRouter.get('/massage', getPatientMassage)
patientRouter.post('/', createPatient)
patientRouter.post('/login', patientLogin)
patientRouter.get('/:patientID', getPatientByID)
patientRouter.put('/:patientID', updatePatient);
patientRouter.delete('/:patientID', deletePatient);

export default patientRouter;