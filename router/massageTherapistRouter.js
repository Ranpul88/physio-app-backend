import express from "express";
import { deleteMassageTherapist, getAllMassageTherapists, getMassageTherapists, updateMassageTherapist } from "../controller/masssageTherapistController.js";

const massageTherapistRouter = express.Router();

massageTherapistRouter.get('/', getAllMassageTherapists)
massageTherapistRouter.get('/active', getMassageTherapists)
massageTherapistRouter.put('/:massagetherapistID', updateMassageTherapist)
massageTherapistRouter.delete('/:massagetherapistID', deleteMassageTherapist)

export default massageTherapistRouter;