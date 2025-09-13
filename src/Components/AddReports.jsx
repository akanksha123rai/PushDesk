import React from 'react'
import { Link } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './header';

const AddReports = () => {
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
          <div className="row titlepad publsih-sticky">
            <div className="col-md-12">
              <div className="mb-3">
                <div className="dashbed-border-bottom" />
              </div>
              <div className="row">
                <div className="col-sm-8">
                  <h4>Add User</h4>
                  <p className="page-sub-head">Add/Edit User</p>
                </div>
                <div className="col-md-4 text-sm-right mt-2">
                  <a
                    href="javascript:history.back()"
                    className="btn-md px-3 py-2 btn-primary"
                  >
                    <i className="fa fa-check-square-o" /> Publish
                  </a>
                  <a
                    href="javascript:history.back()"
                    className="btn-md px-3 py-2 btn-secondary"
                  >
                    <i className="fa fa-chevron-circle-left" /> Cancel
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-8">
              <div className="tabData mt-4">
                <h6>Enter the details below for create/edit Users</h6>
                <div className="mt-2 mb-2">
                  <div className="dashbed-border-bottom" />
                </div>
                <div className="pb-4">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          User name <span className="text-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter User Name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Notification title <span className="text-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Notification Title"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Date <span className="text-red">*</span>
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          placeholder="Enter Date"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Category <span className="text-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter category"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Created date <span className="text-red">*</span>
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          placeholder="Enter Created Date"
                        />
                      </div>
                    </div>
                    
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-header" id="headingOne">
                  <h5 className="mb-0">
                    <button className="btn btn-link text-black shadow-none pl-0 pb-0 staturightghead">
                      Status Update
                    </button>
                  </h5>
                </div>
                <div className="card-body">
                  <div>
                    <label className="logCheck mb-3">
                      <input
                        type="radio"
                        defaultChecked=""
                        name="statusupdate"
                      />
                      <div>Live</div>
                      <span className="checkmark" />
                    </label>
                    <label className="logCheck mb-3">
                      <input type="radio" name="statusupdate" />
                      <div>Expire</div>
                      <span className="checkmark" />
                    </label>
                    <label className="logCheck mb-0">
                      <input type="radio" name="statusupdate" />
                      <div>Deleted</div>
                      <span className="checkmark" />
                    </label>
                  </div>
                </div>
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
  </div>
    </>
  )
}

export default AddReports