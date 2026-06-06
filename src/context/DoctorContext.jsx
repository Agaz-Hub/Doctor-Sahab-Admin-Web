import axios from 'axios';
import { createContext, useState } from 'react';
import { toast } from 'react-toastify';
export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL 
  const [dToken, setdToken] = useState(localStorage.getItem('dToken') || '');


  const [appointments,setAppointments] = useState([])
  const [dashData, setDashData] = useState({
  earnings: 0,
  appointments: 0,
  patients: 0,
  latestAppointments: []
})

const [profileData , setProfileData] = useState(false)


  const getAllAppointments = async () => {
    try {
      const {data} = await axios.get(backendUrl + '/api/doctors/me/appointments' , {headers:{dtoken: dToken}})

      if ( data.success) {
        setAppointments(data.appointments)
      }else {
        toast.error(data.message)
      }
    }catch(error) {
      console.log( error) ;
      toast.error(error.message)
    }
  }

  const completeAppointment = async (appointmentId)=>{
    try{
      const {data} = await axios.patch(backendUrl + `/api/doctors/me/appointments/${appointmentId}/complete` , {} , {headers:{dtoken : dToken}})

       if ( data.success) {
        toast.success(data.message)
        getAllAppointments()
      }else {
        toast.error(data.message)
      }
    }catch(error) {
      console.log(error) ;
      toast.error(error.message)
    }
  }

  const cancelAppointment = async (appointmentId)=>{
    try{
      const {data} = await axios.patch(backendUrl + `/api/doctors/me/appointments/${appointmentId}/cancel` , {} , {headers:{dtoken: dToken}})

       if ( data.success) {
        toast.success(data.message)
        getAllAppointments()
      }else {
        toast.error(data.message)
      }
    }catch(error) {
      console.log(error) ;
      toast.error(error.message)
    }
  }

  const getDashData = async () =>{
    try{
      const {data} = await axios.get(backendUrl + '/api/doctors/me/dashboard' , {headers : {dtoken: dToken}})
      if(data.success) {
        setDashData(data.dashData)
        console.log(dashData)
      }
      else {
        toast.error(data.message)
      }
    }catch(error) {
      console.log(error) ;
      toast.error(error.message)
    }
  }

  const getProfileData = async ()=>{
    try{
      const {data} = await axios.get(backendUrl + '/api/doctors/me/profile' , {headers:{dtoken : dToken}})
      // console.log(data)
      if(data.success){
        setProfileData(data.profileData)
      }
    }
    catch(error) {
      console.log(error) ;
      toast.error(error.message)
    }
  }

  const value = {
    dToken,setdToken, backendUrl, appointments , setAppointments , getAllAppointments , completeAppointment  , cancelAppointment ,
    dashData , setDashData , getDashData , profileData , setProfileData , getProfileData 
  }

  return (
    <DoctorContext.Provider value = {value}>
      {props.children}
    </DoctorContext.Provider>
  )
}

export default DoctorContextProvider