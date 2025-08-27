
import {exiosInstance} from "./index"

export const RegisterUser=async (value)=>{
    try{
          const register= await exiosInstance.post(`http://localhost:8080/api/users/register`,
            value);
            return register.data;
    }catch(err){
        console.log({err:"err.message"})
    }
}
export const LoginUser=async(values)=>{
    try{
          const response=await exiosInstance.post(`http://localhost:8080/api/users/login`,values);
          return response.data;
    }catch(err){
        console.log(err.message);
    }
}
export const getUser=async(values)=>{
    try{
        const user=await exiosInstance.get(`http://localhost:8080/api/users/get-current-user`,values);
        return user.data;
    }catch(err){
        console.log(err.message);
    }
}