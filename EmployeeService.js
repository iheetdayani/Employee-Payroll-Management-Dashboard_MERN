import axios from "axios";

const API_URL="http://localhost:5000/api/Employees"

export const createEmployee=async(Employee)=>{
  const response=await axios.post(API_URL,Employee);
  return response.data;
}
export const GetAllEmployees=async()=>{
  const response=await axios.get(API_URL);
  return response.data;
}

export const GetAllEmployeesById=async(id)=>{
  const response=await axios.get(`${API_URL}/${id}`);
  return response.data;
}