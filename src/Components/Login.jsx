import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Forgot';
import './Dashboard';
import '../App';
import logo from "../assests/img/logo-icon.svg";
import bglogo from "../assests/img/Bl.png";
import email from "../assests/img/email.png";
import lock from "../assests/img/lock.png";
import axios from "axios";

// import '../custom.css'


const Login = () => {

    // const[email,setEmail]=useState('');
    // const[Password,setPassword]=useState('');
    // const[errorMsg,setErrorMsg]=useState('');
    // const navigate=useNavigate();


    // const handleLogin=async()=>{
    //     try{
    //         const res=await axios.post('https://reqres.in/api/login',{
    //             email,
    //             Password,
    //         });

    //         console.log('Login successful.Token:');
    //         navigate('/Dashboard');
            
    //     }catch(error){
    //        setErrorMsg("error");
    //     }
    // }
  return (
   <>
    <div className="wrapper">
        <div className="container-fluid">
            <div className="row align-items-center">
            <div className="col-md-7 pr-0 order-sm-1 order-2">
                <div className="right-section py-4">
                <div className="login-rightcontent text-center mt-auto">
                    <div className="row justify-content-center">
                    <div className="col-md-8 text-center">
                        <div className="leftlogin-logo">
                        <img src={logo} alt="" />
                        </div>
                        <h4>Just Push It.</h4>
                        <p>Stay informed instantly with our app!</p>
                    </div>
                    </div>
                </div>
                <div className="login-rightcontent text-center mt-auto">
                    <h6>
                    © 2025 All rights Reserved{" "}
                    <span className="pl-5"> Privacy Policy</span>{" "}
                    </h6>
                </div>
                </div>
            </div>
            <div className="col-md-5 pl-0 order-sm-2 order-1">
                <div className="login-left pl-sm-0 pl-3">
                <div className="row justify-content-center py-sm-5 py-4">
                    <div className="col-md-9 col-10">
                    <div className="login-rightlogo pt-sm-0 pt-2">
                    <img src={bglogo} alt=''/> 
                    </div>
                    <div className="login-leftcontent mt-sm-5 mt-4">
                        <h4>Welcome Back,</h4>
                        <p>Hey, back to your special place!</p>
                        <div className="position-relative mb-sm-4 mb-3 mt-sm-5 mt-4">
                        <input
                            type="text"
                            className="form-control login-input"
                            placeholder="Enter email"
                            // value={email}
                            // onChange={(e)=>setEmail(e.target.value)}
                        />
                        <img src={email} className="input-email" alt="" />
                        </div>
                        <div className="position-relative">
                        <input
                            type="text"
                            className="form-control login-input"
                            placeholder="Passcode"
                            // value={Password}
                            // onChange={(e)=>setPassword(e.target.value)}
                        />
                        <img src={lock} className="input-email" alt="" />
                       
                        </div>
                        <div className="row mt-3">
                        <div className="col-md-6 col-6">
                            <label className="logCheck dark-logincheck login-label">
                            Remember
                            <input type="checkbox" />
                            <span className="checkmark" />
                            </label>
                        </div>
                        <div className="col-md-6 col-6 text-end">
                           <Link to="/Forgot">
                            <span className="forget-text">Forgot Password?</span>{" "}
                           </Link>
                        </div>
                        <div className="col-md-12">
                        <Link to ="/Dashboard">
                          <button
                                type="button"
                                className="btn login-signbtn mt-sm-4 mt-3">
                                {/* onClick={handleLogin}> */}
                                Sign In
                            </button>
                        </Link>
                          
                           
                            
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
    </div>

   </>
  )
}

export default Login