import mongoose from "mongoose";
const EmployeeSchema=new mongoose.Schema({
   name: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  basicSalary: {
    type: Number,
    required: true
  },
  allowance: {
    type: Number,
    required: true
  },
  deduction: {
    type: Number,
    required: true
  },
  bonus: {
    type: Number,
    required: true
  }
}, { timestamps: true });
const Employee = mongoose.model("Employee", EmployeeSchema);

export default Employee;