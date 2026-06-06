import React , {useContext} from 'react'
import Login from './pages/login'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import {AdminContext} from './context/AdminContext';
import {Route,Routes} from 'react-router-dom';
import Dashboard from './pages/Admin/Dashboard';
import AllApointment from './pages/Admin/AllApointment';
import AddDoctor from './pages/Admin/AddDoctor';
import Doctorslist from './pages/Admin/Doctorslist';

import Sidebar from './components/Sidebar';
import { DoctorContext } from './context/DoctorContext';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorProfile from './pages/Doctor/DoctorProfile';
import DoctorAppointment from './pages/Doctor/DoctorAppointment';
import DocAI from './pages/Doctor/DocAI';
import cors from "cors";

const App = () => {

  const {aToken} = useContext(AdminContext)
  const {dToken} = useContext(DoctorContext)

  
  return aToken || dToken ?  (
    <div className = 'bg-[#F8F9FD]'>
      <ToastContainer />
      <Navbar />
      <div className = 'flex items-start'>
        <Sidebar></Sidebar>
        <Routes>
          {/* Admin Route */}
          <Route path = '/' element ={<Dashboard/>} />
          <Route path = '/admin-dashboard' element ={<Dashboard/>} />
          <Route path = '/all-appointment' element = {<AllApointment/>} />
          <Route path = '/add-doctor' element = {<AddDoctor/>} />
          <Route path = '/doctor-list' element = {<Doctorslist/>} />

          {/* Doctor Route */}
          <Route path = '/' element = {<DoctorDashboard/>} />
          <Route path = '/doctor-dashboard' element = {<DoctorDashboard/>} />
          <Route path = '/doctor-profile' element = {<DoctorProfile/>} />
          <Route path = '/doctor-appointment' element = {<DoctorAppointment/>} />
          <Route path = '/doctor-docAI' element = {<DocAI/>} />
        </Routes>
      </div>
    </div>
  )
  : (
    <>
      <Login />
      <ToastContainer />
    </>
  )
}

export default App