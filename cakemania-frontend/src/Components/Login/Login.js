import React, { useState } from "react";
import "./Login.css";
import { login } from "../../services/authService";
import Dashboard from "../Dashboard/Dashboard";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try 
    {
      setLoading(true);
      const user = await login(userName, password);
      //alert("Login successful!");
    //   onLoginSuccess(user);
    } 
    catch (err) 
    {
      setError(err.message);
    } 
    finally {
      setLoading(false);
    }
  };

//  

return (
    <>
      <div className="login-container">
       
      <div className="login-card">
        <title>Login Form</title>
      <form className="form">     
        <h2 className="cake-heading">Cake Mania</h2>
        <h3>Welcome back..! Please login to continue..</h3>

          <input
            type="text"
            name="userName"
            placeholder="UserName"
            value={userName}
             onChange={(e) => setUserName(e.target.value)}
            required
          />


          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
             onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <span className="error">{error}</span>}

          <p className="forgot">Lost password? <a>Click here!</a></p>
          
          <button type="button" onClick={handleLogin} className="btn signin">
            Sign In
          </button>      
        </form>
        </div>
      </div>
    </>
  );
};

export default Login;
