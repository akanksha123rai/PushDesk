import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Sidebar from './sidebar';
import Header from './header';
import axios from "axios";
const Dashboard = () => {

  // const[user,setUser]=useState([]);

  // useEffect(()=>{
  //   axios.get("https://my-json-server.typicode.com")
  //   .then((res)=>setUser(res.data))
  //   .catch((err)=>{
  //     console.log(err);
  //   })
  // },[])
  
  return (
    <>
      <div className="wrapper">
        {/* <div className="content-wrapper"> */}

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
                      <div className="row">
                        <div className="col-sm-3">
                          <h4>Dashboard</h4>
                          <p>Overview</p>
                        </div>
                      </div>
                      <div className="row mb-4 mt-2">
                        <div className="col-md-3">
                          <div className="curveBox">
                            <div className="row">
                              <div className="col-3">
                                <div className="bluecolor iconSetting">

                                  <i className="fa fa-clock-o" aria-hidden="true" />

                                </div>
                              </div>
                              <div className="col-9 pl-2">
                                <a
                                  href="#"
                                  className="dashTitle  font-weight-light my-2  text-black"
                                >
                                  149
                                </a>
                                <div className="row align-items-center mb-3">
                                  <div className="col-md-10 col-8">
                                    <div className="dot-blue  text-black"> Today Push Notice</div>
                                  </div>
                                  <div className="col-md-2 col-4 text-right">
                                    <div className="tooltip-icon">
                                      <i
                                        className="fa fa-exclamation-circle pr-3"
                                        data-toggle="tooltip"
                                        data-placement="top"
                                        title="Updated in real-time"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="curveBox">
                            <div className="row">
                              <div className="col-3">
                                <div className="orangecolor iconSetting">

                                  <i
                                    className="fa fa-calendar-plus-o"
                                    aria-hidden="true"
                                  />
                                </div>
                              </div>
                              <div className="col-9 pl-2">
                                <a
                                  href="#"
                                  className="dashTitle  font-weight-light my-2  text-black"
                                >
                                  80
                                </a>
                                <div className="row align-items-center mb-3">
                                  <div className="col-md-10 col-8">
                                    <div className="dot-orange text-black">
                                      Upcoming Push Notice{" "}
                                    </div>
                                  </div>
                                  <div className="col-md-2 col-4 text-right">
                                    <div className="tooltip-icon">
                                      <i
                                        className="fa fa-exclamation-circle pr-3"
                                        data-toggle="tooltip"
                                        data-placement="top"
                                        title="Updated in real-time"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="curveBox">
                            <div className="row">
                              <div className="col-3">
                                <div className="greencolor iconSetting">
                                  <i className="fa fa-bell-o" aria-hidden="true" />
                                </div>
                              </div>
                              <div className="col-9 pl-2">
                                <a
                                  href="#"
                                  className="dashTitle  font-weight-light my-2  text-black"
                                >
                                  130
                                </a>
                                <div className="row align-items-center mb-3">
                                  <div className="col-md-10 col-8">
                                    <div className="dot-green text-black">
                                      Last week Push Notice{" "}
                                    </div>
                                  </div>
                                  <div className="col-md-2 col-4 text-right">
                                    <div className="tooltip-icon">
                                      <i
                                        className="fa fa-exclamation-circle pr-3"
                                        data-toggle="tooltip"
                                        data-placement="top"
                                        title="Updated in real-time"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="curveBox">
                            <div className="row">
                              <div className="col-3">
                                <div className="pinkcolor iconSetting">
                                  <i className="fa fa-bell-o" aria-hidden="true" />
                                </div>
                              </div>
                              <div className="col-9 pl-2">
                                <a
                                  href="#"
                                  className="dashTitle  font-weight-light my-2  text-black"
                                >
                                  90
                                </a>
                                <div className="row align-items-center mb-3">
                                  <div className="col-md-10 col-8">
                                    <div className="dot-pink text-black">
                                      Last Month Push Notice
                                    </div>
                                  </div>
                                  <div className="col-md-2 col-4 text-right">
                                    <div className="tooltip-icon">
                                      <i
                                        className="fa fa-exclamation-circle pr-3"
                                        data-toggle="tooltip"
                                        data-placement="top"
                                        title="Updated in real-time"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="curveBox">
                            <div className="row">
                              <div className="col-3">
                                <div className="greencolor iconSetting">
                                  <i className="fa fa-user-o" aria-hidden="true" />
                                </div>
                              </div>
                              <div className="col-9 pl-2">
                                <a
                                  href="#"
                                  className="dashTitle  font-weight-light my-2  text-black"
                                >
                                  20
                                </a>
                                <div className="row align-items-center mb-3">
                                  <div className="col-md-10 col-8">
                                    <div className="dot-green text-black">Registered</div>
                                  </div>
                                  <div className="col-md-2 col-4 text-right">
                                    <div className="tooltip-icon">
                                      <i
                                        className="fa fa-exclamation-circle pr-3"
                                        data-toggle="tooltip"
                                        data-placement="top"
                                        title="Updated in real-time"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="curveBox">
                            <div className="row">
                              <div className="col-3">
                                <div className="pinkcolor iconSetting">
                                  <i className="fa fa-user-o" aria-hidden="true" />
                                </div>
                              </div>
                              <div className="col-9 pl-2">
                                <a
                                  href="#"
                                  className="dashTitle  font-weight-light my-2  text-black"
                                >
                                  260
                                </a>
                                <div className="row align-items-center mb-3">
                                  <div className="col-md-10 col-8">
                                    <div className="dot-pink text-black">Registered</div>
                                  </div>
                                  <div className="col-md-2 col-4 text-right">
                                    <div className="tooltip-icon">
                                      <i
                                        className="fa fa-exclamation-circle pr-3"
                                        data-toggle="tooltip"
                                        data-placement="top"
                                        title="Updated in real-time"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="row mt-3">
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
                              {/* {users.map(user,index)} */}
                                <tr>
                                  <td>1</td>
                                  <td>76543</td>
                                  <td>
                                    <div className="user-sectiontd">
                                      <div className="adimin-tableuser">
                                        <img src='img/user.jpg' />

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
                                        <i
                                          className="fa fa-trash-o"
                                          aria-hidden="true"
                                        />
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
                                        <img src='img/user.jpg' />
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
                                        <i
                                          className="fa fa-trash-o"
                                          aria-hidden="true"
                                        />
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
                                        <img src='img/user.jpg' />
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
                                        <i
                                          className="fa fa-trash-o"
                                          aria-hidden="true"
                                        />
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
                                        <img src='img/user.jpg' />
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
                                        <i
                                          className="fa fa-trash-o"
                                          aria-hidden="true"
                                        />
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
                                        <img src='img/user.jpg' />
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
                                        <i
                                          className="fa fa-trash-o"
                                          aria-hidden="true"
                                        />
                                      </a>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="table-bottomtext pt-3">
                            <p>
                              {" "}
                              <img src='img/flag.png'
                                height="18px"
                                className="mr-1"
                                alt=""
                              />{" "}
                              Russian user data is processed and stored in accordance
                              with the legal requirements of the Russian Federation
                              (Federal Law No. 152-FZ).
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="pagination_rounded">
                            <ul>
                              <li>
                                <a href="#" className="prev">
                                  {" "}
                                  <img src='img/back.svg' />{" "}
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
                                  <img src='img/back.svg' />{" "}
                                </a>
                              </li>
                            </ul>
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






      </div>
      {/* </div> */}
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
                    <img src='img/close.svg' />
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
    </>
  )
}

export default Dashboard