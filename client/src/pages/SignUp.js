import React, {useState} from 'react'
import  "../styles/login.css";
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const[email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const[text, setText] = useState(false);
  const[pass,setPass] = useState(false);
  const[ema, setEma] = useState(false);

  const handleSubmit = async(e)=> {
    e.preventDefault();

    try {
      await axios.post("/user/register", { name, email, password})
      navigate("/login");
    } catch (error) {
        if(error.response.data.message === "Email is already exists") {
          alert("Error: Email is already in use")
        }else {
          alert("Error: Something went wrong...")
        }
        
      }
    }

    console.log(name, password, email)

  return (
    <div className="login-container">
      <h2 className='h2'>SignUp</h2>
      <form className="login-form " onSubmit={handleSubmit}>
        <label className='text-primary p-2'>
          Name:
          
          <input
            className='form-control mt-2'
            type="text"
            value={name}
            placeholder='Enter your email...'
            onChange={(e) => setName(e.target.value)}
          /> 

        </label>

        {text && <label className='text-danger' style={{fontSize:'15px'}}> * Name field is required... *</label>}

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

        {ema && <label className='text-danger' style={{fontSize:'15px'}}> * Email field is required... *</label>}

        <label className='p-1 text-primary'>

          Password:
          <input
            className='form-control mt-2'
            type="password"
            value={password}
            placeholder='Enter password...'
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {pass && <label className='text-danger pt-2' style={{fontSize:'16px'}}> * Password field is required *</label>}
        
        </label>

        <label className='text-center'>          
          <button type="submit" className='btn btn-danger m-2' >
            Register
          </button>
        </label>

        <label className='style text-center text-info'>Already Have an Account <Link to="/login" style={{listStyle:'none', textDecoration:'none'}}> <span className='text-dark m-2' style={{fontFamily:'Roboto'}}>Login</span> </Link> </label>
      </form>
    </div>
  )
}


export default SignUp
