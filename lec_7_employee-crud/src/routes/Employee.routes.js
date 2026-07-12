import express from "express"
import {
    createEmployeeController,
    getEmployeeController,
    getEmployeebyIDController,
    updateEmployeebyIDController,
    deleteEmployeebyIDController
} from "../controller/employee.controllers.js"

const router = express.Router()

router.post("/create" , createEmployeeController);
router.get("/" ,getEmployeeController);
router.get("/:EmpID",getEmployeebyIDController );
router.patch("/update/:EmpID" , updateEmployeebyIDController);
router.delete("/delete/:EmpID", deleteEmployeebyIDController);

export default router;