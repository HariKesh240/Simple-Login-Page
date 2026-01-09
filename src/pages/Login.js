import React, { useContext, useState } from "react";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from 'react-bootstrap/Button';
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const Login = () => {

    const [username,setUsername] = useState(null);
    const [password,setPassword] = useState(null);

    const navigator = useNavigate();
    
    const {login} = useContext(AuthContext);

    const handleLogin = ()=>
    {
        login(username);
        navigator('/dashboard')
    }

  return (
    <div>
      {/* Login Card */}
        <Card className="p-5 col-md-6 mx-auto mt-5">
            <h5 className="text-center mt-3 mb-3">Hi, Welcome Back!</h5>
          {/* Form */}
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>UserName : </Form.Label>
              <Form.Control type="text" value={username} onChange={(e)=> setUsername(e.target.value)} placeholder="Enter Your User Name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Password :</Form.Label>
              <Form.Control type="password" value={password} onChange={(e)=> setPassword(e.target.value)} placeholder="Enter Your Password" />
            </Form.Group>
            <Button  disabled={!username||!password} className="w-100 mt-3" variant="primary" onClick={handleLogin}>Login</Button>
          </Form>
        </Card>
      </div>
  );
};

export default Login;
