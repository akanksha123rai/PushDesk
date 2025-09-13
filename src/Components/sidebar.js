import React, { useState } from 'react'
import { Link } from 'react-router-dom';
// import { Modal,Button } from 'react-bootstrap';



 function Sidebar() {
  // const[show,setShow]=useState(false);
  // const handleClose=()=>setShow(false);
  // const handleShow=()=>setShow(true);
  return (
    <>
       <aside className="main-sidebar sidebar-dark-primary">
        <div className="navbg"></div>
        <div className="text-right leftmenuaction">
          <a
            className=" menucloico closemenu-big"
            data-widget="pushmenu"
            href="#"
            role="button"
          >
            <i className="fa fa-arrow-left" />
          </a>
          <a
            href="#"
            className="menuexpico closemenu-bigopen"
            data-widget="pushmenu"
            role="button">
            <img src='img/menu-left-alt.svg' alt='' width="20px"/> 
          
          </a>
        </div>
        <div className="sidebar">
          <nav className="mt-2">
            <ul
              className="nav nav-pills nav-sidebar flex-column"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
            <li className="nav-item">
            <Link to="/Dashboard" className="nav-link active">
            <img src='img/D.svg' alt=''/>
              <p>Dashboard</p>
              </Link>
            </li>

            <li className="nav-item">
            <Link to="/Users" className="nav-link active">
           <img src="img/U.svg" alt="" />
              <p>User Management</p>
              </Link>
            </li>
            
              <li className="nav-item">
            <Link to="/Content" className="nav-link ">
           <img src="img/N.svg" alt="" />
              <p>Notification Management</p>
              </Link>
            </li>

              <li className="nav-item has-treeview">
              <Link to="/CategoryManagement" className="nav-link ">
                <img src="img/Cat.svg" alt="" />
                <p>Category &amp; Background</p>
              </Link>
                </li>


              <li className="nav-item has-treeview">
              <Link to="/Reports" className='nav-link'>
             <img src="img/R.svg" alt="" />
              <p>Reports</p> 
              </Link>
              </li>
              
              <li className="nav-item has-treeview">
                <Link to="/Packages" className='nav-link'>
                  <img src="img/Package.svg" alt="" />
                  <p>Packages</p> 
                  </Link>
              </li>

              <li className="nav-item has-treeview">
              <Link to="/Contact" className='nav-link'>
                  <img src="img/C.svg" alt="" />
                  <p>Contact Us</p> 
                  </Link>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/*Modal component*/}
      {/* <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Extra Navigation</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>You can put any content here:</p>
          <ul className='list-unstyled'>
            <li><Link to="/Profile" onClick={handleClose}>My Profile</Link></li>
            <li><Link to="/Settings" onClick={handleClose}>Settings</Link></li>
            <li><Link to="/Logout" onClick={handleClose}>Logout</Link></li>
          </ul>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button> ✅
      </Modal.Footer>
      </Modal> */}
    </>
  )
}

export default Sidebar;
