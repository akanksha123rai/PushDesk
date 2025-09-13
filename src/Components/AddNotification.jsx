import React from 'react'
import Sidebar from './sidebar';
import Header from './header';

const AddNotification = () => {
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
                  <h4>Add Notification</h4>
                  <p className="page-sub-head">Add/Edit Notification</p>
                </div>
                <div className="col-md-4 text-sm-end mt-2">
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
          <div className="row mt-4">
            <div className="col-md-8">
              <div className="tabData ">
                <h6>Enter the details below for create/edit Notification</h6>
                <div className="mt-2 mb-2">
                  <div className="dashbed-border-bottom" />
                </div>
                <div className="pb-4">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Notification Title <span className="text-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter User ID"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Select Category <span className="text-red">*</span>
                        </label>
                        <select className="form-control selectpicker">
                          <option value="">Select </option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Start Date.<span className="text-red">*</span>
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          placeholder="Enter Mobile No"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          End Date <span className="text-red">*</span>
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          placeholder="Enter Mobile No"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>
                          Add logo <span className="text-red">*</span>
                        </label>
                        <input
                          type="file"
                          className="form-control custom-file-input"
                          placeholder="Enter User ID"
                        />
                      </div>
                      <div className="form-group">
                        <label>
                          Description <span className="text-red">*</span>
                        </label>
                        <textarea
                          className="form-control"
                          placeholder="Enter Description"
                          rows={5}
                          defaultValue={""}
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mb-sm-0 mb-2">
                      <div className="row">
                        <div className="col-md-12">
                          <label>
                            Geo Location map <span className="text-red">*</span>
                          </label>
                          <div>
                            <iframe
                              className="map-geolocation"
                              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.3204343865!2d77.39619587395619!3d28.500005475737346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce98bcf35c41f%3A0x6f5bf1668672f31!2sSleepwell!5e0!3m2!1sen!2sin!4v1690193700403!5m2!1sen!2sin"
                              allowFullScreen=""
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <label>
                        Add Banner image <span className="text-red">*</span>
                      </label>
                    </div>
                    <div className="col-md-12 mb-3">
                      <div className="row align-items-center">
                        <div className="col-md-11 col-10">
                          <input type="text" className="form-control" />
                        </div>
                        <div className="col-md-1 col-2">
                          <span className="add-button">
                            <i className="fa fa-plus" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <label>
                        Add Media files <span className="text-red">*</span>
                      </label>
                    </div>
                    <div className="col-md-12 mb-3">
                      <div className="row align-items-center mb-3">
                        <div className="col-md-11 col-10">
                          <input type="text" className="form-control" />
                        </div>
                        <div className="col-md-1 col-2">
                          <span className="add-button">
                            <i className="fa fa-plus" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                      <div className="row align-items-center mb-3">
                        <div className="col-md-11 col-10">
                          <input type="text" className="form-control" />
                        </div>
                        <div className="col-md-1 col-2">
                          <span className="add-button">
                            <i className="fa fa-plus" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                      <div className="row align-items-center mb-3">
                        <div className="col-md-11 col-10">
                          <input type="text" className="form-control" />
                        </div>
                        <div className="col-md-1 col-2">
                          <span className="add-button">
                            <i className="fa fa-trash" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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

export default AddNotification
