import EmployeeModel from "../models/empolyee.model.js";

export const createEmployeeController = async (req, res) => {
    try {
        const { employeeName, email, mobile, designation, employeeID, company, address } = req.body;
        if (!employeeName || !email || !employeeID) {
            return res.status(400).json({
                success: false,
                message: "enter all required details"
            })
        }
        const newEmployee = await EmployeeModel.create({
            employeeName,
            email,
            mobile,
            designation,
            employeeID,
            company,
            address
        });

        return res.status(201).json({
            success: true,
            message: "employee created",
            data: newEmployee
        })
    } catch (error) {
        console.log("error at server " + error.message);
        return res.status(500).json({
            success: false,
            message: "internal server error",
        })
    }
}

export const getEmployeeController = async (req, res) => {
    try {
        const allEmployee = await EmployeeModel.find()

        return res.status(201).json({
            success: true,
            message: "employee fetched",
            data: allEmployee
        })
    } catch (error) {
        console.log("error at server " + error.message);
        return res.status(500).json({
            success: false,
            message: "internal server error",
        })
    }
}

export const getEmployeebyIDController = async (req, res) => {
    try {
        const { EmpID } = req.params;
        const singleEmployee = await EmployeeModel.findOne(
            { employeeID: EmpID }
        )

        return res.status(201).json({
            success: true,
            message: "single employee fetched",
            data: newEmployee
        })
    } catch (error) {
        console.log("error at server " + error.message);
        return res.status(500).json({
            success: false,
            message: "internal server error",
        })
    }
}

export const updateEmployeebyIDController = async (req, res) => {
    try {
        const { EmpID } = req.params;
        const { employeeName, email, mobile, designation, employeeID, company, address } = req.body;
        const singleEmployee = await EmployeeModel.findOneAndUpdate(
            { employeeID: EmpID },
            {
                employeeName,
                email,
                mobile,
                designation,
                employeeID,
                company,
                address
            },
            {
                new: true,
                runValidators: true
            }
        )

        return res.status(201).json({
            success: true,
            message: "single employee updated",
            data: newEmployee
        })
    } catch (error) {
        console.log("error at server " + error.message);
        return res.status(500).json({
            success: false,
            message: "internal server error",
        })
    }
}

export const deleteEmployeebyIDController = async (req, res) => {
    try {
        const { EmpID } = req.params;
        const singleEmployee = await EmployeeModel.findOneAndDelete(
            { employeeID: EmpID }
        )

        return res.status(200).json({
            success: true,
            message: "single employee deleted",
            data: newEmployee
        })
    } catch (error) {
        console.log("error at server " + error.message);
        return res.status(500).json({
            success: false,
            message: "internal server error",
        })
    }
}