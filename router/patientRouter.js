import express from "express";
import { deletePatient, getAllPatients, getPatientByID, getPatientMassage, getPatients, updatePatient } from "../controller/patientController.js";

const patientRouter = express.Router();

patientRouter.get('/', getAllPatients)
patientRouter.get('/active', getPatients)
patientRouter.get('/massage', getPatientMassage)
patientRouter.get('/:patientID', getPatientByID)
patientRouter.put('/:patientID', updatePatient);
patientRouter.delete('/:patientID', deletePatient);

export default patientRouter;