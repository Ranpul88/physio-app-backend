import express from "express"
import { adminLogin, createAdmin } from "../controller/adminController.js";

const adminRouter = express.Router();

adminRouter.post('/', createAdmin)
adminRouter.post('/login', adminLogin)

export default adminRouter;