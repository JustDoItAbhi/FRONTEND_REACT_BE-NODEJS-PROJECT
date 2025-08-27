import { useEffect, useState } from "react";
import Login from "./Login";
import Register from "./Register";
import { Link } from "react-router-dom";
import {exiosInstance} from "../components/apis/index"
import {getUser} from './apis/users'
function Home(){
const handleLogin=async (values)=>{
try{
  const response= await getUser(values);
    console.log(response);

}catch(err){
  console.log(err.message);
}
}


    return(
        <div  className="flex flex-col gap-2 p-4">

            <h1 onClick={handleLogin}>Home</h1>
            <Link to="/Login">Login</Link>
            <Link to="/Register" >Register</Link>
        </div>
    )
}
export default Home;