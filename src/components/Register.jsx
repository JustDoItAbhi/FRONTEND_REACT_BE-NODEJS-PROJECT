import { Form, Button, Input, message } from "antd";
import { Link , useNavigate} from "react-router-dom";
import axios, { Axios } from "axios";
import { RegisterUser } from "./apis/users";
import Login from "./Login";
function Register() {
  const navigate=useNavigate();
const handleClick=async (values)=>{

  try{ 
  const data=await RegisterUser(values);

    if(data.success){

      message.success(data.message);
      console.log(data.message);
      navigate('/login')
 
    }else{
      message.error(data.message);
    }
  }catch(err){
    console.log(err.message)
  }
}
  
  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <header className="sm:mx-auto sm:w-full sm:max-w-sm">
        <main className="main-area mw-500 text-center">
          <section>
            <h2 className="text-xl font-bold mb-4">Book My Show Register</h2>
          </section>

          <section>
            <Form
              layout="horizontal"
              className="flex flex-col gap-2"
              name="register"
              onFinish={handleClick}
            >
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Please enter your Name" }]}
              >
                <Input
                  className="block w-full rounded-md px-3 py-1.5"
                  placeholder="Enter your name"
                />
              </Form.Item>

              {/* Email */}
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
                  Register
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
  );
}

export default Register;
