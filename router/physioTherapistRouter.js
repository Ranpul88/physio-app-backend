import express from "express"
import { createPhysiotherapist, deletePhysiotherapist, getAllPhysiotherapists, getPhysiotherapists, physiotherapistLogin, updatePhysiotherapist } from "../controller/physioTherapistController.js";

const physioTherapistRouter = express.Router();

physioTherapistRouter.post('/', createPhysiotherapist)
physioTherapistRouter.get('/', getAllPhysiotherapists)
physioTherapistRouter.post('/login', physiotherapistLogin)
physioTherapistRouter.get('/active', getPhysiotherapists)
physioTherapistRouter.put('/:physiotherapistID', updatePhysiotherapist)
physioTherapistRouter.delete('/:physiotherapistID', deletePhysiotherapist)

export default physioTherapistRouter;