import axios from "axios";

export const exiosInstance=axios.create({
    headers:{
        "Content-Type" :"application/json",
        "Authorization":`Bearer ${JSON.parse(localStorage.getItem("token"))}`
    }
});

 
// axiosInstance.interceptors.request.use((config) => {
//   const token = JSON.parse(localStorage.getItem("token")); // read token at request time
//   if (token) {
//     config.headers["Authorization"] = `Bearer ${token}`;
//   }
//   return config;
// });