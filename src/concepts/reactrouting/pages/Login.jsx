import React, { useState, useRef } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  
  const [passwordIcon, setPasswordIcon] = useState(false);
  const eyeRef = useRef();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const togglePassword = () => {
    if (eyeRef.current.type === "password") {
      eyeRef.current.type = "text";
      setPasswordIcon(true);
    } else {
      eyeRef.current.type = "password";
      setPasswordIcon(false);
    }
  };

  const handleForm = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="w-[30%] h-[45%] rounded-2xl shadow-2xl shadow-gray-300 p-2">
        <form onSubmit={handleForm}>
          <h1 className="text-center font-extrabold text-3xl">Login</h1>
          
          <div className="flex flex-col w-[80%] m-auto p-2 gap-3">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              className="p-2 border-1 rounded-sm"
              value={formData.email}
              onChange={handleInput}
            />
          </div>

          <div className="flex flex-col w-[80%] m-auto p-2 gap-3 relative">
            <label htmlFor="password">password</label>
            <input
              ref={eyeRef}
              type="password"
              name="password"
              className="p-2 border-1 rounded-sm"
              value={formData.password}
              onChange={handleInput}
            />
            
            
            <div 
              className='w-[30px] h-[30px] bg-red-300 absolute top-12.5 right-7 cursor-pointer flex items-center justify-center' 
              onClick={togglePassword}
            >
              {
                passwordIcon ? <AiOutlineEye size={20}/> : <AiOutlineEyeInvisible size={20}/>
              }
            </div>
          </div>

          <div className="flex flex-col w-[80%] m-auto p-2 gap-3">
            <button className="bg-blue-200 p-3 rounded-sm">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;