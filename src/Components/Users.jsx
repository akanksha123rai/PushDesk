import React from 'react'
import { Link } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './header';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';







const Users = () => {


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

                  <div className="row">
                    <div className="col-md-12">
                      
                    </div>
                  </div>

                  <div className="row titlepad">
                    <div className="col-md-12">
                      <div className="mb-3">
                        <div className="dashbed-border-bottom" />
                      </div>
                      <div className="row align-items-end">
                        <div className="col-sm-9 mb-sm-0 mb-3">
                          <h4>Manage Users</h4>
                          <p className="page-sub-head pb-3">
                            Showing 1 to 10 of 57 list
                          </p>
                          <Link
                            to="/AddUser"
                            className="btn btn-primary d-inline-block me-sm-3">
                            <i className="fa fa-user me-2"></i>Add More
                          </Link>

                          <Link
                            to="#"
                            className="btn-md btn-dark d-inline-block me-sm-3">
                            <i className="fa fa-file-excel-o me-2" />Export
                          </Link>

                          <a
                            href="#"
                            data-toggle="modal"
                            data-target="#filter"
                            className="btn-md mr-0 btn-dark d-inline-block "
                            onClick={handleShow} >
                            <i class="fa fa-filter me-2"></i>
                            Filter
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
                          <thead>
                            <tr>
                              <th>#</th>
                              <th>User Id</th>
                              <th>User Detail</th>
                              <th>Email Id</th>
                              <th>Country</th>
                              <th>Status</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>1</td>
                              <td>76543</td>
                              <td>
                                <div className="user-sectiontd">
                                  <div className="adimin-tableuser">
                                    <img src="img/user.jpg" />
                                  </div>
                                  <h2>
                                    Aniket singh
                                    <br />
                                    <span>+9876543876</span>
                                  </h2>
                                </div>
                              </td>
                              <td>aniket@gmail.com</td>
                              <td>India</td>
                              <td>
                                <span className="badge bad-status badge-success">
                                  Active
                                </span>
                              </td>
                              <td>
                                <div className="table-actionsicons">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-eye"></i>
                                  </Link>
                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-18"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>2</td>
                              <td>76543</td>
                              <td>
                                <div className="user-sectiontd">
                                  <div className="adimin-tableuser">
                                    <img src="img/user.jpg" />
                                  </div>
                                  <h2>
                                    Aniket singh
                                    <br />
                                    <span>+9876543876</span>
                                  </h2>
                                </div>
                              </td>
                              <td>aniket@gmail.com</td>
                              <td>Zamunda</td>
                              <td>
                                <span className="badge bad-status badge-danger">
                                  Inactive
                                </span>
                              </td>
                              <td>
                                <div className="table-actionsicons">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-eye"></i>
                                  </Link>
                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-18"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>3</td>
                              <td>76543</td>
                              <td>
                                <div className="user-sectiontd">
                                  <div className="adimin-tableuser">
                                    <img src="img/user.jpg" />
                                  </div>
                                  <h2>
                                    Aniket singh
                                    <br />
                                    <span>+9876543876</span>
                                  </h2>
                                </div>
                              </td>
                              <td>aniket@gmail.com</td>
                              <td>Russia</td>
                              <td>
                                <span className="badge bad-status badge-success">
                                  Active
                                </span>
                              </td>
                              <td>
                                <div className="table-actionsicons">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-eye"></i>
                                  </Link>
                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-18"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>4</td>
                              <td>76543</td>
                              <td>
                                <div className="user-sectiontd">
                                  <div className="adimin-tableuser">
                                    <img src="img/user.jpg" />
                                  </div>
                                  <h2>
                                    Aniket singh
                                    <br />
                                    <span>+9876543876</span>
                                  </h2>
                                </div>
                              </td>
                              <td>aniket@gmail.com</td>
                              <td>Freedonia</td>
                              <td>
                                <span className="badge bad-status badge-danger">
                                  Inactive
                                </span>
                              </td>
                              <td>
                                <div className="table-actionsicons">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-eye"></i>
                                  </Link>
                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-18"
                                  >
                                    <i className="fa fa-trash-o" aria-hidden="true" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>5</td>
                              <td>76543</td>
                              <td>
                                <div className="user-sectiontd">
                                  <div className="adimin-tableuser">
                                    <img src="img/user.jpg" />
                                  </div>
                                  <h2>
                                    Aniket singh
                                    <br />
                                    <span>+9876543876</span>
                                  </h2>
                                </div>
                              </td>
                              <td>aniket@gmail.com</td>
                              <td>India</td>
                              <td>
                                <span className="badge bad-status badge-success">
                                  Active
                                </span>
                              </td>
                              <td>
                                <div className="table-actionsicons">
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-pencil" aria-hidden="true" />
                                  </Link>
                                  <Link
                                    to="/AddUser"
                                    className="f-16 mr-2"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Edit">
                                    <i className="fa fa-eye"></i>
                                  </Link>
                                  <a
                                    href="#"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Delete"
                                    className="text-danger f-18"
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




       
        
      </div>
    </>
  )
}

export default Users;
