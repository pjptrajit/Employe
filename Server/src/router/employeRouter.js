import { getEmploye } from "../controller/getEmploye.js";
import {createEmploye} from '../controller/createEmploye.js';
import deleteEmploy from "../controller/deleteEmploye.js";
import express from "express";
import updateEmploye from "../controller/updateEmploye.js";



const router = express.Router();

router.get("/getEmploye", getEmploye);
router.post("/createEmploye", createEmploye);
router.delete("/deleteEmploye/:id",deleteEmploy );
router.put("/updateEmploye/:id",updateEmploye);

export default router;