import React from 'react'
import { Link } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './header';

const Packages = () => {
  return (
   <>
    <div className="wrapper">
     <div className="container-fluid">
        <div className="row">
          <div className="col-md-1">
                <Sidebar />
          </div>
          <div className="col-md-11 ps-0">
              <Header />
   
      <section className="content mb-5">
        <div className="container-fluid">
          <div className="row titlepad">
            <div className="col-md-12">
              <div className="mb-3">
                <div className="dashbed-border-bottom" />
              </div>
              <div className="row align-items-center py-2">
                <div className="col-sm-9">
                  <h4>Packages</h4>
                  <p className="page-sub-head mb-0">Just Push it.</p>
                </div>
                <div className="col-md-3 text-right">
                  
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="mb-3">
                <div className="dashbed-border-bottom" />
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mt-3">
              <div className="packeges-card text-center">
              
                <div>
                  <p>3 Pushes</p>
                  <h4>$0.99</h4>
                </div>
              </div>
            </div>
            <div className="col-md-4  mt-3">
              <div className="packeges-card text-center">
                <p>5 Pushes</p>
                <h4>$1.42</h4>
              </div>
            </div>
            <div className="col-md-4  mt-3">
              <div className="packeges-card text-center">
                <p>10 Pushes</p>
                <h4>$2.70</h4>
              </div>
            </div>
            <div className="col-md-4  mt-3">
              <div className="packeges-card text-center">
                <p>20 Pushes</p>
                <h4>$5.10</h4>
              </div>
            </div>
            <div className="col-md-4  mt-3">
              <div className="packeges-card text-center">
                <p>55 Pushes</p>
                <h4>$11.50</h4>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
  </div>
  <div
    className="modal fade"
    id="forgetpassword"
    tabIndex={-1}
    role="dialog"
    aria-labelledby="loginpopupTitle"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-dialog-centered" role="document">
      <div className="modal-content bg-dark modalPad">
        <form className="needs-validation" noValidate="">
          <div className="modal-header position-relative border-0">
            <div className="">
              <button
                type="button"
                className="close-btn"
                data-dismiss="modal"
                aria-label="Close"
              >
                <img src="img/close.svg" />
              </button>
              <div className="">
                <h5>Change Password</h5>
                <p className="mb-0">Fill the below fields</p>
              </div>
            </div>
          </div>
          <div className="modal-body pt-0">
            <div className="row">
              <div className="col-md-12">
                <div className="form-group">
                  <label>New password</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter New Password"
                  />
                </div>
              </div>
              <div className="col-md-12">
                <div className="form-group">
                  <label>Re-type New password</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Re-type New Password"
                  />
                </div>
              </div>
              <div className="col-md-12 mt-3">
                <a href="#" className="btn btn-primary">
                  Update password
                </a>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
  <div
    className="modal fade"
    id="filter"
    tabIndex={-1}
    role="dialog"
    aria-labelledby="loginpopupTitle"
    aria-hidden="true"
  >
    <div className="modal-dialog  modal-dialog-centered" role="document">
      <div className="modal-content bg-dark modalPad">
        <form className="needs-validation" noValidate="">
          <div className="modal-header position-relative border-0">
            <div className="">
              <button
                type="button"
                className="close-btn"
                data-dismiss="modal"
                aria-label="Close"
              >
                <img src="img/close.svg" />
              </button>
              <div className="">
                <h5>List of Content</h5>
                <p className="mb-0">Filter</p>
              </div>
            </div>
          </div>
          <div className="modal-body pt-0">
            <div className="row">
              <div className="col-md-12">
                <div className="form-group Country-select">
                  <label htmlFor="exampleFormControlSelect1">Select Name</label>
                  <select className="form-control selectpicker">
                    <option>Select</option>
                  </select>
                </div>
              </div>
              <div className="col-md-12">
                <div className="form-group Country-select">
                  <label htmlFor="exampleFormControlSelect1">
                    Select Country
                  </label>
                  <select className="form-control selectpicker">
                    <option>Select</option>
                  </select>
                </div>
              </div>
              <div className="col-md-12 mt-1">
                <a href="#" className="btn btn-primary">
                  Apply Filters
                </a>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
  </div>
   </>
  )
}

export default Packages
