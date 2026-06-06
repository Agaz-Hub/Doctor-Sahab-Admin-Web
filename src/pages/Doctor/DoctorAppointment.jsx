import React, { useState, useRef, useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import axios from "axios";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { toast } from "react-toastify";

const DoctorAppointment = () => {
  const {
    dToken,
    appointments,
    profileData,
    getAllAppointments,
    completeAppointment,
    cancelAppointment,
    getProfileData,
  } = useContext(DoctorContext);

  const { slotDateFormat } = useContext(AppContext);
  console.log(profileData)
  // Track which appointment has active video call
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [activeAppointmentId, setActiveAppointmentId] = useState(null);
  const videoContainerRef = useRef(null);

  const backendUrl = 'http://localhost:4000'

  useEffect(() => {
    if (dToken) {
      getAllAppointments();
      getProfileData();
    }
      
  }, [dToken]);

  // 🩺 Start Video Call
  const handleStartCall = async (appointmentId) => {
  try {
    const { data } = await axios.get(
      `${backendUrl}/api/doctor/zego-token/${appointmentId}`,
      { headers: { dtoken: dToken } }
    );

    if (data.success) {
      const { kitToken, roomId } = data;

      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zp.joinRoom({
        container: videoContainerRef.current,
        scenario: { mode: ZegoUIKitPrebuilt.VideoConference },
        showScreenSharingButton: true,
      });
    } else {
      console.error(data.message);
    }
  } catch (error) {
    console.error("Error starting call:", error);
  }
};


  return (
    <div className="w-full max-w-6xl m-5">
      <p className="mb-3 text-lg font-medium">All Appointments</p>

      <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll">
        <div className="max-sm:hidden grid grid-cols-[0.3fr_1.5fr_1fr_1.2fr_0.8fr_1fr] gap-1 py-3 px-6 border-b">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {appointments
          .slice()
          .reverse()
          .map((item, index) => (
            <div
              className="flex flex-wrap justify-between max-sm:text-base sm:grid grid-cols-[0.3fr_1.5fr_1fr_1.2fr_0.8fr_1fr] gap-1 items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50"
              key={item._id}
            >
              <p className="max-sm:hidden">{index + 1}</p>
              <div className="flex items-center gap-2">
                <img
                  className="w-8 rounded-full"
                  src={item.userData.image}
                  alt=""
                />
                <p>{item.userData.name}</p>
              </div>
              <div>
                <p className="text-xs inline border border-primary px-2 rounded-full">
                  {item.payment ? "online" : "CASH"}
                </p>
              </div>
              <p>
                {slotDateFormat(item.slotDate)}, {item.slotTime}
              </p>
              <p>${item.amount}</p>

              {/* 🎬 Action Field */}
              <div className="flex flex-col items-center justify-center gap-2">
                {item.cancelled ? (
                  <p className="text-red-400 text-xs font-medium">Cancelled</p>
                ) : item.iscompleted ? (
                  <p className="text-green-500 text-xs font-medium">
                    Completed
                  </p>
                ) : (
                  <>
                    {activeAppointmentId === item._id ? (
                      <>
                        {/* 🔹 Embedded Zego Video UI */}
                        <div
                          ref={videoContainerRef}
                          className="w-[350px] h-[250px] rounded-md overflow-hidden border border-gray-300"
                        />
                        <button
                          onClick={() => {
                            setActiveRoomId(null);
                            setActiveAppointmentId(null);
                          }}
                          className="bg-red-500 text-white text-xs px-3 py-1 rounded mt-1"
                        >
                          End Call ✕
                        </button>
                      </>
                    ) : (
                      <div className="flex gap-2">
                        <img
                          onClick={() => cancelAppointment(item._id)}
                          className="w-6 cursor-pointer"
                          src={assets.cancel_icon}
                          alt=""
                        />
                        <img
                          onClick={() => completeAppointment(item._id)}
                          className="w-6 cursor-pointer"
                          src={assets.tick_icon}
                          alt=""
                        />
                        <button
                          onClick={() => handleStartCall(item._id)}
                          className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded"
                        >
                          Start Video Call
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default DoctorAppointment;
