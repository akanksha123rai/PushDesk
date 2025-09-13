import React from 'react'
import { Link } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './header';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


const Content = () => {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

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
                      <div className="row align-items-end">
                        <div className="col-sm-9 mb-sm-0 mb-3">
                          <h4>Manage Notification</h4>
                          <p className="page-sub-head pb-3">
                            Showing 1 to 10 of 57 list
                          </p>

                          <Link
                            to="/AddNotification"
                            className="btn-md btn-primary d-inline-block me-sm-3">
                            <i className="fa fa-users me-2"></i> Add More
                          </Link>

                          <a
                            href="#"
                            data-toggle="modal"
                            data-target="#filter"
                            className="btn-md btn-dark d-inline-block"
                            onClick={handleShow}>
                            <i class="fa fa-filter me-2"></i> Filter
                          </a>
                        </div>
                        <div className="col-md-3">
                          <input
                            className="form-control searchinput"
                            type="text"
                            placeholder="Search Content..."
                          />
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
                    <div className="col-md-12">
                      <div className="table-responsive table-card">
                        <table
                          className="table table-striped table-dark admintable"
                          cellSpacing={0}
                          cellPadding={0}
                        >
                          <tbody>
                            <tr>
                              <th>#</th>
                              <th>
                                {" "}
                                <div className="noti-title">Push Notice Title</div>{" "}
                              </th>
                              <th>Push Notice Description</th>
                              <th>Push Notice Address</th>
                              <th>Push Notice Category</th>
                              <th>Push Notice Background Color</th>
                              <th>Push Notice logo</th>
                              <th>Push Notice Date &amp; Time </th>
                              <th>Push Notice Expiry Date</th>
                              <th>Push Notice Background Image </th>
                              <th>Action</th>
                            </tr>
                            <tr>
                              <td>1</td>
                              <td className="table-boldtext">Aniket Singh</td>
                              <td>
                                <div className="description-tablecontent">
                                  We would like to clarify that the payment model
                                  applies only to users who create advertising
                                </div>
                              </td>
                              <td>
                                1234 Elm Street Springfield, IL 62704 United States
                              </td>
                              <td>Bonues</td>
                              <td>
                                <span className="background-badge" />{" "}
                              </td>
                              <td className="noti-tablelogo">
                                <div className="table-logo">
                                  <img src="img/pushtime-logo.png" alt="" />
                                </div>
                              </td>
                              <td>
                                04/03/2025 <span className="ml-1">4:15</span>
                              </td>
                              <td>04/03/2025</td>
                              <td className="noti-tableback">
                                <div
                                  data-toggle="modal"
                                  data-target="#img-box"
                                  className="table-back"
                                >
                                  <img src="img/caste.jpg" alt="" />
                                </div>
                              </td>
                              <td>
                                <div className="notification-action">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>


                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-16"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>2</td>
                              <td className="table-boldtext">Aniket Singh</td>
                              <td>
                                <div className="description-tablecontent">
                                  We would like to clarify that the payment model
                                  applies only to users who create advertising
                                </div>
                              </td>
                              <td>
                                1234 Elm Street Springfield, IL 62704 United States
                              </td>
                              <td>Bonues</td>
                              <td>
                                <span className="background-badge pink" />{" "}
                              </td>
                              <td className="noti-tablelogo">
                                <div className="table-logo">
                                  <img src="img/pushtime-logo.png" alt="" />
                                </div>
                              </td>
                              <td>
                                04/03/2025 <span className="ml-1">4:15</span>
                              </td>
                              <td>04/03/2025</td>
                              <td className="noti-tableback">
                                <div
                                  data-toggle="modal"
                                  data-target="#img-box"
                                  className="table-back"
                                >
                                  <img src="img/caste.jpg" alt="" />
                                </div>
                              </td>
                              <td>
                                <div className="notification-action">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>


                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-16"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>3</td>
                              <td className="table-boldtext">Aniket Singh</td>
                              <td>
                                <div className="description-tablecontent">
                                  We would like to clarify that the payment model
                                  applies only to users who create advertising
                                </div>
                              </td>
                              <td>
                                1234 Elm Street Springfield, IL 62704 United States
                              </td>
                              <td>Bonues</td>
                              <td>
                                <span className="background-badge blue" />{" "}
                              </td>
                              <td className="noti-tablelogo">
                                <div className="table-logo">
                                  <img src="img/pushtime-logo.png" alt="" />
                                </div>
                              </td>
                              <td>
                                04/03/2025 <span className="ml-1">4:15</span>
                              </td>
                              <td>04/03/2025</td>
                              <td className="noti-tableback">
                                <div
                                  data-toggle="modal"
                                  data-target="#img-box"
                                  className="table-back"
                                >
                                  <img src="img/caste.jpg" alt="" />
                                </div>
                              </td>
                              <td>
                                <div className="notification-action">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>


                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-16"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>4</td>
                              <td className="table-boldtext">Aniket Singh</td>
                              <td>
                                <div className="description-tablecontent">
                                  We would like to clarify that the payment model
                                  applies only to users who create advertising
                                </div>
                              </td>
                              <td>
                                1234 Elm Street Springfield, IL 62704 United States
                              </td>
                              <td>Bonues</td>
                              <td>
                                <span className="background-badge green" />{" "}
                              </td>
                              <td className="noti-tablelogo">
                                <div className="table-logo">
                                  <img src="img/pushtime-logo.png" alt="" />
                                </div>
                              </td>
                              <td>
                                04/03/2025 <span className="ml-1">4:15</span>
                              </td>
                              <td>04/03/2025</td>
                              <td className="noti-tableback">
                                <div
                                  data-toggle="modal"
                                  data-target="#img-box"
                                  className="table-back"
                                >
                                  <img src="img/caste.jpg" alt="" />
                                </div>
                              </td>
                              <td>
                                <div className="notification-action">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>


                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-16"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>5</td>
                              <td className="table-boldtext">Aniket Singh</td>
                              <td>
                                <div className="description-tablecontent">
                                  We would like to clarify that the payment model
                                  applies only to users who create advertising
                                </div>
                              </td>
                              <td>
                                1234 Elm Street Springfield, IL 62704 United States
                              </td>
                              <td>Bonues</td>
                              <td>
                                <span className="background-badge orange" />{" "}
                              </td>
                              <td className="noti-tablelogo">
                                <div className="table-logo">
                                  <img src="img/pushtime-logo.png" alt="" />
                                </div>
                              </td>
                              <td>
                                04/03/2025 <span className="ml-1">4:15</span>
                              </td>
                              <td>04/03/2025</td>
                              <td className="noti-tableback">
                                <div
                                  data-toggle="modal"
                                  data-target="#img-box"
                                  className="table-back"
                                >
                                  <img src="img/caste.jpg" alt="" />
                                </div>
                              </td>
                              <td>
                                <div className="notification-action">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>


                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-16"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="table-bottomtext pt-3">
                        <p>
                          {" "}
                          <img
                            src="img/flag.png"
                            height="18px"
                            className="mr-1"
                            alt=""
                          />{" "}
                          Russian user data is processed and stored in accordance with
                          the legal requirements of the Russian Federation (Federal Law
                          No. 152-FZ).
                        </p>
                      </div>
                    </div>
                    <div className="pagination_rounded">
                      <ul>
                        <li>
                          <a href="#" className="prev">
                            {" "}
                            <img src="img/back.svg" />{" "}
                          </a>
                        </li>
                        <li className="active">
                          <a href="#">1</a>{" "}
                        </li>
                        <li className="hidden-xs">
                          <a href="#">2</a>{" "}
                        </li>
                        <li className="hidden-xs">
                          <a href="#">3</a>{" "}
                        </li>
                        <li className="visible-xs">
                          <a href="#">...</a>{" "}
                        </li>
                        <li>
                          <a href="#">32</a>{" "}
                        </li>
                        <li>
                          <a href="#" className="next">
                            {" "}
                            <img src="img/back.svg" />{" "}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton >
        <Modal.Title>List of Users</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p className="mb-3">Filter</p>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">Select ID No.</label>
            <select className="form-control ">
              <option>Select</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">Select Email</label>
            <select className="form-control ">
              <option>Select</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">Select Country</label>
            <select className="form-control ">
              <option>Select</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">Select Phone No.</label>
            <select className="form-control ">
              <option>Select</option>
            </select>
          </div>

          <div className="col-md-12 text-start ">
            <Button variant="primary apply-btn">Apply Filters</Button>
          </div>
        </div>

          </Modal.Body>

          
        </Modal>
       
        
        <div
          className="modal fade"
          id="img-box"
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
                      <h5>Push Notice Background Image </h5>
                    </div>
                  </div>
                </div>
                <div className="modal-body pt-0">
                  <div className="row justify-content-center mt-4">
                    <div className="col-md-10">
                      <div className="modal-bgimg text-center">
                        <img src="img/caste.jpg" alt="" />
                      </div>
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

export default Content
