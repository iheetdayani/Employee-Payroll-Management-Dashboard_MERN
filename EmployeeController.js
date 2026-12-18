import Employee from "../Models/Employee.js"
const createEmployee=async(req,res)=>{
  try{
    const data=await Employee.create(req.body);
    res.status(201).json({
      data:data,
      message:"Employee created SuccessFully"
    })
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error While create Employee"
    })
  }
}
const GetAllEmployee=async(req,res)=>{
  try{
    const data=await Employee.find();
    res.status(201).json({
      data:data,
      message:"Employee Fetched SuccessFully"
    })
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error While Fetched Employee"
    })
  }
}
const GetAllEmployeeByTheirId=async(req,res)=>{
  try{
    const data=await Employee.findById(req.params.id);
     if (!data) {
      return res.status(404).json({
        message: "Employee Not Found"
      });
    }
    res.status(201).json({
      data:data,
      message:"Employee Fetched SuccessFully By Their Id"
    })
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error While Fetched Employee By Their Id"
    })
  }
}
export  {createEmployee,GetAllEmployee,GetAllEmployeeByTheirId}