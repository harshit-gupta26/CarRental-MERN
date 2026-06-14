// import React, { useEffect, useState } from 'react'
// import Title from '../../components/owner/Title'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const ManageBookings = () => {

//   const { currency, axios } = useAppContext()

//   const [bookings, setBookings] = useState([])

//   const fetchOwnerBookings = async ()=>{
//     try {
//       const { data } = await axios.get('/api/bookings/owner')
//       data.success ? setBookings(data.bookings) : toast.error(data.message)
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const changeBookingStatus = async (bookingId, status)=>{
//     try {
//       const { data } = await axios.post('/api/bookings/change-status', {bookingId, status})
//       if(data.success){
//         toast.success(data.message)
//         fetchOwnerBookings()
//       }else{
//         toast.error(data.message)
//       }
      
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(()=>{
//     fetchOwnerBookings()
//   },[])

//   return (
//     <div className='px-4 pt-10 md:px-10 w-full'>
      
//       <Title title="Manage Bookings" subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."/>

//       <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>

//         <table className='w-full border-collapse text-left text-sm text-gray-600'>
//           <thead className='text-gray-500'>
//             <tr>
//               <th className="p-3 font-medium">Car</th>
//               <th className="p-3 font-medium max-md:hidden">Date Range</th>
//               <th className="p-3 font-medium">Total</th>
//               <th className="p-3 font-medium max-md:hidden">Payment</th>
//               <th className="p-3 font-medium">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((booking, index)=>(
//               <tr key={index} className='border-t border-borderColor text-gray-500'>

//                 <td className='p-3 flex items-center gap-3'>
//                   <img src={booking.car.image} alt="" className='h-12 w-12 aspect-square rounded-md object-cover'/>
//                   <p className='font-medium max-md:hidden'>{booking.car.brand} {booking.car.model}</p>
//                 </td>

//                 <td className='p-3 max-md:hidden'>
//                   {booking.pickupDate.split('T')[0]} to {booking.returnDate.split('T')[0]}
//                 </td>

//                 <td className='p-3'>{currency}{booking.price}</td>

//                 <td className='p-3 max-md:hidden'>
//                   <span className='bg-gray-100 px-3 py-1 rounded-full text-xs'>offline</span>
//                 </td>

//                 <td className='p-3'>
//                   {booking.status === 'pending' ? (
//                     <select onChange={e=> changeBookingStatus(booking._id, e.target.value)} value={booking.status} className='px-2 py-1.5 mt-1 text-gray-500 border border-borderColor rounded-md outline-none'>
//                       <option value="pending">Pending</option>
//                       <option value="cancelled">Cancelled</option>
//                       <option value="confirmed">Confirmed</option>
//                     </select>
//                   ): (
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'confirmed' ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>{booking.status}</span>
//                   )}
//                 </td>

//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>

//     </div>
//   )
// }

// export default ManageBookings




import React, { useEffect, useState } from 'react'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from "motion/react";

const ManageBookings = () => {

  const { currency, axios } = useAppContext()
  const [bookings, setBookings] = useState([])

  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/owner')
      data.success ? setBookings(data.bookings) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post('/api/bookings/change-status', { bookingId, status })
      if (data.success) {
        toast.success(data.message)
        fetchOwnerBookings()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchOwnerBookings()
  }, [])

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-6 md:px-10 py-10 w-full relative overflow-hidden [color-scheme:dark]">
      
      {/* Background Ambient Glow Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      {/* Main Layout Branded Title Block */}
      <div className="relative z-10">
        <Title 
          title="Manage Bookings" 
          subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
        />
      </div>

      {/* Analytics Summary Ledger Section */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 mb-8">
        
        {/* Metric 1: Aggregate Transactions */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Bookings</p>
          <h2 className="text-4xl font-black mt-2 tracking-tight">{bookings.length}</h2>
        </div>

        {/* Metric 2: Live Operational Allocations */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Confirmed</p>
          <h2 className="text-4xl font-black text-green-400 mt-2 tracking-tight">
            {bookings.filter(b => b.status === "confirmed").length}
          </h2>
        </div>

        {/* Metric 3: Consolidated Gross Fleet Revenue */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Revenue</p>
          <h2 className="text-4xl font-black text-blue-400 mt-2 tracking-tight">
            <span className="text-2xl mr-0.5 font-bold">{currency}</span>
            {bookings.reduce((acc, item) => acc + (Number(item.price) || 0), 0).toLocaleString()}
          </h2>
        </div>

      </div>

      {/* Dynamic Render Flow Layer */}
      {bookings.length === 0 ? (
        <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-16 text-center mt-8 max-w-5xl mx-auto">
          <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
            <span className="text-lg">💼</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">No Bookings Yet</h2>
          <p className="text-slate-400 mt-2 max-w-xs mx-auto text-sm">
            Platform par abhi tak koi customer bookings records generate nahi huye hain.
          </p>
        </div>
      ) : (
        /* Booking Visual Architecture Matrix Grid */
        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8 w-full">
          {bookings.map((booking, index) => (
            <motion.div
              key={booking._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col sm:flex-row transition-all duration-500"
            >
              
              {/* Left Column: Visual Car Profile Thumbnail */}
              <div className="relative overflow-hidden w-full sm:w-2/5 aspect-video sm:aspect-auto min-h-[200px] bg-slate-900 border-b sm:border-b-0 sm:border-r border-white/5">
                <img
                  src={booking.car?.image}
                  alt={`${booking.car?.brand} Asset Render`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Right Column: Information Manifest Block */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                
                <div>
                  {/* Vehicle Context Title */}
                  <h2 className="text-2xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
                    {booking.car?.brand} <span className="text-slate-400 font-medium">{booking.car?.model}</span>
                  </h2>
                  
                  {/* System Identifiers Sub-label */}
                  <p className="text-xs text-slate-400 mt-1.5 font-medium tracking-wide">
                    Booking ID: <span className="font-mono text-slate-300 bg-white/5 px-2 py-0.5 rounded border border-white/5">{booking._id?.slice(-6).toUpperCase()}</span>
                  </p>

                  {/* Booking Timeline Metadata Section */}
                  <div className="mt-5 space-y-2.5 text-xs text-slate-300 font-medium bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm">📅</span>
                      <span>Pickup: <strong className="text-white font-semibold">{booking.pickupDate?.split("T")[0]}</strong></span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm">🏁</span>
                      <span>Return: <strong className="text-white font-semibold">{booking.returnDate?.split("T")[0]}</strong></span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm">📍</span>
                      <span className="truncate">Hub: <strong className="text-slate-400 font-medium">{booking.car?.location || 'Main Depot'}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Economic Matrix Grid Bottom Layout */}
                <div className="space-y-4">
                  
                  {/* Value Block Wrapper */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center shadow-inner">
                    <div>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Revenue Amount</p>
                      <h3 className="text-2xl font-black text-blue-400 mt-0.5 tracking-tight">
                        <span className="text-sm mr-0.5 font-bold">{currency}</span>
                        {booking.price?.toLocaleString()}
                      </h3>
                    </div>
                    
                    {/* Native Fallback Badge for Verification Contexts */}
                    <span className="text-[9px] font-extrabold bg-white/5 text-slate-400 border border-white/10 px-2 py-1 rounded-md uppercase tracking-widest">
                      Offline settlement
                    </span>
                  </div>

                  {/* Operational Status Select Controller Layer */}
                  <div className="w-full">
                    {booking.status === 'pending' ? (
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase pl-1">Modify State Request</label>
                        <select
                          value={booking.status}
                          onChange={(e) => changeBookingStatus(booking._id, e.target.value)}
                          className="w-full bg-[#1E293B] border border-white/10 rounded-2xl px-4 py-3 text-white text-xs font-semibold uppercase tracking-wider outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all cursor-pointer"
                        >
                          <option value="pending" className="bg-[#0F172A]">⏳ Stay Pending</option>
                          <option value="confirmed" className="bg-[#0F172A]">✅ Confirm Order</option>
                          <option value="cancelled" className="bg-[#0F172A]">❌ Cancel Order</option>
                        </select>
                      </div>
                    ) : (
                      /* Final Immutable Locked States Display Indicator */
                      <div className="flex items-center gap-2 w-full pt-1">
                        {booking.status === 'confirmed' ? (
                          <span className="w-full text-center px-4 py-2.5 rounded-xl bg-green-500/10 text-green-300 border border-green-500/20 text-xs font-bold tracking-widest uppercase backdrop-blur-md">
                            ● Confirmed Reservation
                          </span>
                        ) : (
                          <span className="w-full text-center px-4 py-2.5 rounded-xl bg-red-500/10 text-red-300 border border-red-500/20 text-xs font-bold tracking-widest uppercase backdrop-blur-md">
                            ✕ Cancelled Transaction
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>
      )}

    </div>
  )
}

export default ManageBookings;
