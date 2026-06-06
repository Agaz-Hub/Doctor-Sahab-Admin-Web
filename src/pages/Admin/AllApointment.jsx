import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AllApointment = () => {

  const {aToken,appointments,getAllAppointments,cancelAppointment} = useContext(AdminContext)
  const {calculateAge,slotDateFormat} = useContext(AppContext)

  useEffect (()=> {
    if ( aToken) {
      getAllAppointments()
    }
  },[aToken])

  return (
    <div className = 'w-full max-w-6xl m-5'>
      <p className ='mb-3 text-lg font-medium'>All Appointments</p>

      <div className = 'bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>
        <div className = ' sm:grid grid-cols-[0.5fr_3fr_1fr_3_fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b' >
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor's Name</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

        {appointments.map((items,index)=> (
          <div className ='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-6 border-b hover:bg-gray-500' key = {index}>
            <p className='max-sm:hidden'>{index+1}</p>
            <div className='flex items-center gap-2'>
              <img className ='w-8 rounded full ' src={items.userData.image} alt="" /> <p>{items.userData.name}</p>
            </div>
            <p className='max-sm:hidden'> {calculateAge(items.userData.dob)}</p>
            <p>{slotDateFormat(items.slotDate)},{items.slotTime}</p>
             <div className='flex items-center gap-2'>
              <img className ='w-8 rounded full bg-gray-200 ' src={items.docData.image} alt="" /> <p>{items.docData.name}</p>
            </div>
            <p>{'$'}{items.amount}</p>
            {items.cancelled ? <p className = 'text-red-400 text-xs font-medium '>cancelled</p> : items.iscompleted ?<p className='text-green-500 text-xs font-medium ' >Completed</p> : <img onClick={()=>{cancelAppointment(items._id)}} className = 'w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
            }
            

          </div>
          
        ))}
        
      </div>
      
    </div>
  )
}

export default AllApointment
