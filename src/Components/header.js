import React from 'react'
import { Link } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';

function Header() {

  function toggleDarkMode() {
    document.body.classList.toggle("light-theme");
  }


  return (
    <>

      <div className="content-header pb-3">
        <div className="container-fluid mt-3">
          <div className="row align-items-center">
            <div className="col-md-4 col-1">
              <a
                className="d-block d-md-none"
                data-widget="pushmenu"
                href="#"
                role="button">
                <img src='img/menu-left-alt.svg' className='mobile-leftmenu' width="25px" />
              </a>
              <Link
                className="d-none d-sm-block"
                to="/Dashboard"
                role="button"
              >

              </Link>

              <Link
                className='d-none d-sm-block'
                to="/Dashboard"
                role="button">

                <img src='img/Wh.png' className='lightmode-logo' />
              </Link>

            </div>
            <div className="col-md-7 col-11 user-profile offset-md-1">
              <div className="d-flex justify-content-end align-items-center">
                <div className="mr-sm-4 mr-3 pt-1">
                  <label className="switch mb-0">

                    <input type="checkbox" onClick={toggleDarkMode} />
                    <span className="slider round" />
                  </label>
                </div>
                {/* <div className="notificationbar mr-sm-3 mr-2">
                  <div
                    data-toggle="dropdown"
                    className="dropdown d-inline-block cursor-pointer"
                  >
                    <div className="notification-iconbg">
                      <img src='img/notification.svg' className='float-none notification-icon' />
                      <span className="notify-dots" />
                    </div>
                    <div className="dropdown-menu dropdown-menu-md tableaction notificationtab useraction-dropdown dropdown-menu-right">
                      <div className="px-3 py-2">
                        <div className="row">
                          <div className="col-md-6">
                            <h5>Notifications</h5>
                          </div>
                          <div className="col-md-6 text-right">
                            <a
                              href="#"
                              id="mark-all"
                              className="text-theme f-12"
                            >
                              Mark all as read
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="notify-detil">
                        <a href="#" className="d-block">
                          <div className="dashbed-border-bottom" />
                          <div className="notifylist bg-dark">
                            <div>
                              You have a new Registration No.{" "}
                              <strong>#CS8654</strong>. Please accept the same.
                              <br />
                              <span className="mt-1 d-block f-12 font-weight-normal">
                                <i className="fa fa-calendar" /> 15 min ago
                              </span>
                            </div>
                          </div>
                        </a>
                        <a href="#" className="d-block">
                          <div className="dashbed-border-bottom" />
                          <div className="notifylist">
                            <div>
                              Your have added the new course{" "}
                              <strong>UI Design</strong>
                              <br />
                              <span className="mt-1 d-block f-12 font-weight-normal">
                                <i className="fa fa-calendar" /> 15-07-2023 |
                                12:00 AM
                              </span>
                            </div>
                          </div>
                        </a>
                        <a href="#" className="d-block">
                          <div className="dashbed-border-bottom" />
                          <div className="notifylist">
                            <div>
                              You have a new Registration No.{" "}
                              <strong>#CS8654</strong>. Please accept the same.
                              <br />
                              <span className="mt-1 d-block f-12 font-weight-normal">
                                <i className="fa fa-calendar" /> 14-07-2023 |
                                11:00 AM
                              </span>
                            </div>
                          </div>
                        </a>
                        <a href="#" className="d-block">
                          <div className="dashbed-border-bottom" />
                          <div className="notifylist bg-dark">
                            <div>
                              Your have added the new course{" "}
                              <strong>UI Design</strong>
                              <br />
                              <span className="mt-1 d-block f-12 font-weight-normal">
                                <i className="fa fa-calendar" /> 12-07-2023 |
                                10:00 AM
                              </span>
                            </div>
                          </div>
                        </a>
                        <a href="#" className="d-block">
                          <div className="dashbed-border-bottom" />
                          <div className="notifylist bg-dark">
                            <div>
                              You have a new Registration No.{" "}
                              <strong>#CS8654</strong>. Please accept the same.
                              <br />
                              <span className="mt-1 d-block f-12 font-weight-normal">
                                <i className="fa fa-calendar" /> 15 min ago
                              </span>
                            </div>
                          </div>
                        </a>
                        <a href="#" className="d-block">
                          <div className="dashbed-border-bottom" />
                          <div className="notifylist">
                            <div>
                              Your have added the new course{" "}
                              <strong>UI Design</strong>
                              <br />
                              <span className="mt-1 d-block f-12 font-weight-normal">
                                <i className="fa fa-calendar" /> 15-07-2023 |
                                12:00 AM
                              </span>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div> */}


                <Dropdown align="end" className="notificationbar mr-sm-3 mr-2">
                  <Dropdown.Toggle as="div" className="cursor-pointer dropdown-toggle-no-arrow">
                    <div className="notification-iconbg">
                      <img src="img/notification.svg" className="float-none notification-icon" />
                      <span className="notify-dots" />
                    </div>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="notification-dropdown-menu p-0">
                    <div className="dropdown-header d-flex justify-content-between align-items-center px-3 py-2">
                      <h5 className="mb-0 col-md-6 ">Notifications</h5>
                      <a href="#" className="text-theme f-12">Mark all as read</a>
                    </div>
                    <div className="notify-detil overflow-auto" style={{ maxHeight: '300px' }}>
                      <div className="notifylist bg-dark p-3 border-bottom">
                        <div>
                          You have a new Registration No. <strong>#CS8654</strong>. Please accept the same.
                          <br />
                          <span className="mt-1 d-block f-12 font-weight-normal">
                            <i className="fa fa-calendar" /> 15 min ago
                          </span>
                        </div>
                      </div>
                      <div className="notifylist p-3 border-bottom">
                        <div>
                          Your have added the new course <strong>UI Design</strong>
                          <br />
                          <span className="mt-1 d-block f-12 font-weight-normal">
                            <i className="fa fa-calendar" /> 15-07-2023 | 12:00 AM
                          </span>
                        </div>
                      </div>
                      <div className="notifylist p-3 border-bottom">
                        <div>
                          You have a new Registration No. <strong>#CS8654</strong>. Please accept the same.
                          <br />
                          <span className="mt-1 d-block f-12 font-weight-normal">
                            <i className="fa fa-calendar" /> 14-07-2023 | 11:00 AM
                          </span>
                        </div>
                      </div>
                    </div>
                  </Dropdown.Menu>
                </Dropdown>





                {/* <div className="dropdown userData">
                  <a data-toggle="dropdown" href="#" aria-expanded="true">
                    <p>
                      Nishu Garg <span>Super Admin</span>
                    </p>
                    <img src='img/user.jpg' className='img-circle mr-1' width={36} />
                    <img src='img/dot.svg' className='float-none' />

                  </a>
                  <div
                    className="dropdown-menu dropdown-menu-md tableaction useraction-dropdown dropdown-menu-right"
                    style={{ left: "inherit", right: 0 }}
                  >
                    <ul>
                      <li>
                        <a href="#forgetpassword" data-toggle="modal">
                          <i className="fa fa-lock" /> Change Password
                        </a>
                      </li>
                      <li>
                        <a href="login.html">
                          <i className="fa fa-sign-out" /> Logout
                        </a>
                      </li>
                    </ul>
                    <div className="user-updatedbox">
                      <p>Last updated on 16/04/2025</p>
                    </div>
                  </div>
                  
                </div> */}


                <Dropdown align="end" className="userData">
                  <Dropdown.Toggle as="div" className="d-flex align-items-center cursor-pointer dropdown-toggle-no-arrow">
                    <div className="text-right mr-2">
                      <p  className="mb-0 text-white">Nishu Garg <span className="d-block small">Super Admin</span></p>
                    </div>
                    <img src="img/user.jpg" className="img-circle mr-1" width={36} />
                    <img src="img/dot.svg" className="float-none" />
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="dropdown-menu-md tableaction useraction-dropdown dropdown-menu-right show">
                    <ul className="mb-0 p-0">
                      <li>
                        <Link to="/Forgot" data-toggle="modal">
                          <i className="fa fa-lock" /> Change Password
                        </Link>
                      </li>

                      <Link to="/Login">
                        <li>
                          <i className="fa fa-sign-out" /> Logout
                        </li>
                      </Link>
                    </ul>
                    <div className="user-updatedbox">
                      <p className="mb-0">Last updated on 16/04/2025</p>
                    </div>
                  </Dropdown.Menu>
                </Dropdown>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header;