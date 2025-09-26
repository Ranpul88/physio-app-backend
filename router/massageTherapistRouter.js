import express from "express";
import { createMassageTherapist, deleteMassageTherapist, getAllMassageTherapists, getMassageTherapists, massageTherapistLogin, updateMassageTherapist } from "../controller/masssageTherapistController.js";

const massageTherapistRouter = express.Router();

massageTherapistRouter.post('/', createMassageTherapist)
massageTherapistRouter.get('/', getAllMassageTherapists)
massageTherapistRouter.post('/login', massageTherapistLogin)
massageTherapistRouter.get('/active', getMassageTherapists)
massageTherapistRouter.put('/:massagetherapistID', updateMassageTherapist)
massageTherapistRouter.delete('/:massagetherapistID', deleteMassageTherapist)

export default massageTherapistRouter;