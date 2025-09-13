
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './Components/Login';
import Forgot from './Components/Forgot';
import ResetPass from './Components/ResetPass';
import Dashboard from './Components/Dashboard';
import AddCategorymanagement from './Components/AddCategorymanagement';
import Users from './Components/Users';
import Content from './Components/Content';
import CategoryManagement from './Components/CategoryManagement';
import Reports from './Components/Reports';
import Packages from './Components/Packages';
import Contact from './Components/Contact';
import AddUser from './Components/AddUser';
import AddNotification from './Components/AddNotification';
import AddReports from './Components/AddReports';
import UserActivity from './Components/UserActivity';
import RevenuePackage from './Components/RevenuePackage';
import CategoryInsights from './Components/CategoryInsights';
import LocationInsights from './Components/LocationInsights';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Forgot" element={<Forgot />} />
      <Route path="/ResetPass" element={<ResetPass/>}/>
      <Route path='/Dashboard' element={<Dashboard/>}/> 
      <Route path='/AddCategorymanagement' element={<AddCategorymanagement/>}/>
      <Route path='/Users' element={<Users/>} />
      <Route path='/Content' element={<Content/>}/>
      <Route path='/CategoryManagement' element={<CategoryManagement/>}/>
      <Route path='/Reports' element={<Reports/>}/>
      <Route path='/Packages' element={<Packages/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      <Route path='/AddUser' element={<AddUser/>}/>
      <Route path='/AddNotification' element={<AddNotification/>}/>
      <Route path='/AddReports' element={<AddReports/>}/>
      <Route path='/UserActivity' element={<UserActivity/>}/>
      <Route path='/RevenuePackage' element={<RevenuePackage/>}/>
      <Route path='/CategoryInsights' element={<CategoryInsights/>}/>
      <Route path='/LocationInsights' element={<LocationInsights/>}/>
      
     
    </Routes>
  );
}

export default App;

