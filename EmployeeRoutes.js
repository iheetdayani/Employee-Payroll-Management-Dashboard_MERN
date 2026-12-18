import { createEmployee,GetAllEmployee,GetAllEmployeeByTheirId } from "../Controller/EmployeeController.js";

import express from "express";

const router=express.Router();
router.get("/",GetAllEmployee);

router.get("/:id",GetAllEmployeeByTheirId);

router.post("/",createEmployee);

export default router;