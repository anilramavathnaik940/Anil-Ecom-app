import React, {useState} from 'react'
import  "../styles/login.css";
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

//import {useCookies} from 'react-cookie';



const Login = () => {
  const navigate = useNavigate();
  
 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  //const[_,setCookies] = useCookies(["access_token"])

  const handleSubmit = async (e)=> {
    e.preventDefault();

    try {
      
      const res = await axios.post("/user/login", { email, password});
      
      //setCookies("access_token", res.data.token);

      localStorage.setItem("userId", res.data.userId);

     

      navigate("/");

    } catch (error) {
        if(error.response.data.message === "Wrong password") {
          alert("Error: Password  is Incorrect")
        }else {
          alert("Error: Something went wrong...")
        }
        
      }
  }


  return (
    <div className="login-container">
      <h2 className='text-center'>Login</h2>
      <form className="login-form " onSubmit={handleSubmit}>
        <label className='text-primary p-2'>
          Email:
          
          <input
            className='form-control mt-2'
            type="email"
            value={email}
            placeholder='Enter your email...'
            onChange={(e) => setEmail(e.target.value)}
          /> 

        </label>

        
        <label className='p-1 text-primary'>
          Password:
          <input
            className='form-control mt-2'
            type="password"
            value={password}
            placeholder='Enter password...'
            onChange={(e) => setPassword(e.target.value)}
          />

        </label>

        <label className='text-center'>          
          <button type="submit" className='btn btn-danger m-2' >
            Login
          </button>
        </label>

        <label className='style text-center text-info'>Don't Have an Account <Link to="/signup" style={{listStyle:'none', textDecoration:'none'}}> <span className='text-dark m-2' style={{fontFamily:'Roboto'}}>SignUp</span> </Link> </label>

      </form>
    </div>
  )
}

export default Login
