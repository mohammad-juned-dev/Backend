import mongoose from "mongoose"

const employeeSchema = new mongoose.Schema(
    {
        employeeName: {
            required: [true, "employee name is requiired"],
            type: String,
            trim: true
        },
         email: {
            required: [true, "email ID is requiired"],
            type: String,
            trim: true
        },
         mobile : {
            type: String,
            minlength : [10 , "minimum 10 characters are required"] ,
             maxlength : [10 , "maximum 10 characters are required"] ,
        },
         designation : {
            type: String,
            dafault : "DEVELOPER",
            enum : ["Developer" , "Manager"]
        },
        employeeID: {
            required: [true, "employee ID is requiired"],
            type: String,
            trim: true
        },
        company :{
            type :String,
            default :"none"
        },
        address : {
             type :String,
            default :"none"
        }
    },
    {
        timestamps : true,
    }
);

const EmployeeModel = mongoose.model("employees" ,employeeSchema )
export default EmployeeModel;