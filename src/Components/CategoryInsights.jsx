import React from 'react'
import { Link } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './header';


const CategoryInsights = () => {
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
              <div>
                <div className="dashbed-border-bottom" />
              </div>
              <div className="row align-items-center my-4">
                <div className="col-sm-7 mb-sm-0 mb-3">
                  <h4>Manage Reports</h4>
                  <p className="page-sub-head mb-0">
                    Showing 1 to 10 of 57 list
                  </p>
                </div>
                <div className="col-md-5">
                  <div className="row">
                    <div className="col-md-9 col-8">
                      <input
                        className="form-control searchinput"
                        type="text"
                        placeholder="Search User..."
                      />
                    </div>
                    <div className="col-md-3 col-4">
                      <a
                        href="#"
                        data-toggle="modal"
                        data-target="#filter"
                        className="btn-md btn-dark w-100 d-inline-block mr-0 new-fliterbtn"
                        
                      >
                       <i className="fa fa-filter"></i> Filter  
                      </a>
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
              <div className="row pt-3 align-items-center">
                <div className="col-md-12 mb-sm-0 mb-2">
                  
                    <Link to="/Reports">
                                    <span className="reports-category mr-sm-2 mr-1 active">
                                        <i className="fa fa-pie-chart"></i> Push Notification
                                        Performance Report
                                      </span>
                                  </Link>
                                    
                                    
                                       <Link to="/UserActivity">
                                       <span className="reports-category mr-sm-2 mr-1">
                                       <i className="fa fa-users"></i> User Activity Report
                                         </span>
                                        </Link>
                  
                                        <Link to="/RevenuePackage">
                                         <span className="reports-category mr-sm-2 mr-1">
                                       <i className="fa fa-puzzle-piece"></i> Revenue &amp;
                                          Package Report
                                       </span>
                                        </Link>
                                   
                                     <Link to= "/CategoryInsights">
                                       <span className="reports-category mr-sm-2 mr-1">
                                        <i className="fa fa-th-list"></i> Category Insights
                                          Report
                                       </span>
                                    </Link>
                                    
                                    <Link to="/LocationInsights">
                                        <span className="reports-category">
                                      <i className="fa fa-map-marker" /> Location Insights
                                        Report
                                      </span>
                                    </Link>
                </div>
               
              </div>
            </div>
          </div>
          <div className="row pt-2">
            <div className="col-md-12">
              <div className="table-responsive table-card">
                <table
                  className="table table-striped table-dark  admintable"
                  cellSpacing={0}
                  cellPadding={0}
                >
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Category Name</th>
                      <th>Number of notifications</th>
                      <th>Total Views</th>
                      <th>Total Subscribers</th>
                      <th>Average CTR</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Discounts</td>
                      <td>120</td>
                      <td>45,000</td>
                      <td>8,200</td>
                      <td>5.2%</td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>Bonuses</td>
                      <td>85</td>
                      <td>30,500</td>
                      <td>6,100</td>
                      <td>4.8%</td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>Volunteering</td>
                      <td>60</td>
                      <td>22,300</td>
                      <td>4,500</td>
                      <td>6.1%</td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td>Student Works</td>
                      <td>150</td>
                      <td>50,000</td>
                      <td>10,400</td>
                      <td>5.5%</td>
                    </tr>
                    <tr>
                      <td>5</td>
                      <td>Entertainment</td>
                      <td>200</td>
                      <td>75,000</td>
                      <td>15,300</td>
                      <td>6.7%</td>
                    </tr>
                    <tr>
                      <td>6</td>
                      <td>Fashion</td>
                      <td>200</td>
                      <td>75,000</td>
                      <td>15,300</td>
                      <td>6.7%</td>
                    </tr>
                    <tr>
                      <td>7</td>
                      <td>Beauty &amp; Health</td>
                      <td>200</td>
                      <td>75,000</td>
                      <td>15,300</td>
                      <td>6.7%</td>
                    </tr>
                    <tr>
                      <td>8</td>
                      <td>Fashion</td>
                      <td>200</td>
                      <td>75,000</td>
                      <td>15,300</td>
                      <td>6.7%</td>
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
                <h5>List of Users</h5>
                <p className="mb-0">Filter</p>
              </div>
            </div>
          </div>
          <div className="modal-body pt-0">
            <div className="row">
              <div className="col-md-12">
                <div className="form-group Country-select">
                  <label htmlFor="exampleFormControlSelect1">
                    Select Country
                  </label>
                  <select className="form-control selectpicker ">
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
            <div className="row justify-content-center mt-3">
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

export default CategoryInsights