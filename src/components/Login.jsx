import { Form,Button,Input } from "antd";
import Register from "./Register";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import {LoginUser} from './apis/users'
function Login(){

const navigate=useNavigate();

const handleLogin=async (values)=>{
try{
  const response= await LoginUser(values);

  if(response.success){
    console.log(response.message);
    const token=response.data;

    localStorage.setItem("token",JSON.stringify(token));
    navigate('/Home');
  }else{
    console.log(response.message);
  }
}catch(err){
  console.log(err.message);
}
}


    return(
         <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <header className="sm:mx-auto sm:w-full sm:max-w-sm">
        <main className="main-area mw-500 text-center">
          <section>
            <h2 className="text-xl font-bold mb-4">Book My Show Login</h2>
          </section>

          <section>
            <Form
              layout="horizontal"
              className="flex flex-col gap-2"
              name="register"
              onFinish={handleLogin}
            >
              
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, message: "Please enter your Email" }]}
              >
                <Input
                  className="block w-full rounded-md px-3 py-1.5"
                  type="email"
                  placeholder="Enter your email"
                />
              </Form.Item>

              {/* Password */}
              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: "Please enter your Password" }]}
              >
                <Input.Password
                  className="block w-full rounded-md px-3 py-1.5"
                  placeholder="Enter your password"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  className="flex w-full justify-center rounded-md"
                  type="primary"
                  htmlType="submit"
                >
                  Login
                </Button>
              </Form.Item>
            </Form>

            {/* Navigation */}
            <div className="mt-4">
              <p>
                Already a user?{" "}
                <Link to="/Login" className="text-indigo-500 hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </section>
        </main>
      </header>
    </div>
    )
}
export default Login;