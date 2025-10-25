import express from "express"
import { deletePhysiotherapist, getAllPhysiotherapists, getPhysiotherapists, updatePhysiotherapist } from "../controller/physioTherapistController.js";

const physioTherapistRouter = express.Router();

physioTherapistRouter.get('/', getAllPhysiotherapists)
physioTherapistRouter.get('/active', getPhysiotherapists)
physioTherapistRouter.put('/:physiotherapistID', updatePhysiotherapist)
physioTherapistRouter.delete('/:physiotherapistID', deletePhysiotherapist)

export default physioTherapistRouter;