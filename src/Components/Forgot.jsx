import React from 'react'
import './Login';
import '../App';
import { Link } from 'react-router-dom';
import logo from "../assests/img/logo-icon.svg";
import logo2 from "../assests/img/Bl.png";
import email from "../assests/img/email.png";


const Forgot = () => {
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
                  <h4>Just Push It</h4>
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
                  <img src= {logo2} alt="" />
                </div>
                <div className="login-leftcontent mt-sm-5 mt-4">
                  <h4>Forgot Password?</h4>
                  <p>please enter email to reset your password</p>
                  <div className="position-relative mb-sm-4 mb-3 mt-sm-5 mt-4">
                    <input
                      type="text"
                      className="form-control login-input"
                      placeholder="Enter email"
                    />
                    <img src={email} className="input-email" alt="" />
                  </div>
                  <div className="position-relative" />
                  <div className="position-relative" />
                  <div className="row mt-3">
                    <div className="col-md-6 col-6"></div>
                    <div className="col-md-6 col-6 text-end">
                    <Link to="/">
                      <span className="login-text">Back to login</span>{" "}
                    </Link>
                    </div>
                    <div className="col-md-12">
                      <a href="dashboard.html">
                        <button
                          type="button"
                          className="btn login-signbtn mt-sm-2 mt-3"
                        >
                          Submit
                        </button>
                      </a>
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

export default Forgot