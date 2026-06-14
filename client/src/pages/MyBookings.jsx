// import React, { useEffect, useState } from 'react'
// import { assets} from '../assets/assets'
// import Title from '../components/Title'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import { motion } from 'motion/react'

// const MyBookings = () => {

//   const { axios, user, currency } = useAppContext()

//   const [bookings, setBookings] = useState([])

//   const fetchMyBookings = async ()=>{
//     try {
//       const { data } = await axios.get('/api/bookings/user')
//       if (data.success){
//         setBookings(data.bookings)
//       }else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(()=>{
//     user && fetchMyBookings()
//   },[user])

//   return (
//     <motion.div 
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.6 }}
    
//     className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl'>

//       <Title title='My Bookings'
//        subTitle='View and manage your all car bookings'
//        align="left"/>

//        <div>
//         {bookings.map((booking, index)=>(
//           <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: index * 0.1, duration: 0.4 }}
          
//           key={booking._id} className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-12'>
//             {/* Car Image + Info */}

//             <div className='md:col-span-1'>
//               <div className='rounded-md overflow-hidden mb-3'>
//                 <img src={booking.car.image} alt="" className='w-full h-auto aspect-video object-cover'/>
//               </div>
//               <p className='text-lg font-medium mt-2'>{booking.car.brand} {booking.car.model}</p>

//               <p className='text-gray-500'>{booking.car.year} • {booking.car.category} • {booking.car.location}</p>
//             </div>

//             {/* Booking Info */}
//             <div className='md:col-span-2'>
//               <div className='flex items-center gap-2'>
//                 <p className='px-3 py-1.5 bg-light rounded'>Booking #{index+1}</p>
//                 <p className={`px-3 py-1 text-xs rounded-full ${booking.status === 'confirmed' ? 'bg-green-400/15 text-green-600' : 'bg-red-400/15 text-red-600'}`}>{booking.status}</p>
//               </div>

//               <div className='flex items-start gap-2 mt-3'>
//                 <img src={assets.calendar_icon_colored} alt="" className='w-4 h-4 mt-1'/>
//                 <div>
//                   <p className='text-gray-500'>Rental Period</p>
//                   <p>{booking.pickupDate.split('T')[0]} To {booking.returnDate.split('T')[0]}</p>
//                 </div>
//               </div>

//               <div className='flex items-start gap-2 mt-3'>
//                 <img src={assets.location_icon_colored} alt="" className='w-4 h-4 mt-1'/>
//                 <div>
//                   <p className='text-gray-500'>Pick-up Location</p>
//                   <p>{booking.car.location}</p>
//                 </div>
//               </div>
//             </div>

//            {/* Price */}
//            <div className='md:col-span-1 flex flex-col justify-between gap-6'>
//               <div className='text-sm text-gray-500 text-right'>
//                 <p>Total Price</p>
//                 <h1 className='text-2xl font-semibold text-primary'>{currency}{booking.price}</h1>
//                 <p>Booked on {booking.createdAt.split('T')[0]}</p>
//               </div>
//            </div>


//           </motion.div>
//         ))}
//        </div>
      
//     </motion.div>
//   )
// }

// export default MyBookings




import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const MyBookings = () => {

  const { axios, user, currency } = useAppContext()
  const [bookings, setBookings] = useState([])

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/user')
      if (data.success) {
        setBookings(data.bookings)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    user && fetchMyBookings()
  }, [user])

  // Helper function to calculate duration days safely
  const calculateDuration = (pickup, drop) => {
    const start = new Date(pickup)
    const end = new Date(drop)
    const difference = Math.abs(end - start)
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24))
    return days === 0 ? 1 : days
  }

  // Helper function to render status badges styling dynamically
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-300 border-green-500/30'
      case 'completed':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      case 'pending':
      default:
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    }
  }

  return (
    <div className='min-h-screen bg-[#0F172A] text-white pt-28 pb-20 px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48'>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='max-w-7xl mx-auto w-full text-sm'
      >
        {/* Header Section with Booking Count Badge */}
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-10'>
          <Title 
            title='My Bookings'
            subTitle='View and manage your premium car rentals'
            align="left"
          />
          {bookings.length > 0 && (
            <span className='self-start sm:self-center px-4 py-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-full font-semibold tracking-wide text-xs uppercase shadow-lg shadow-blue-500/5'>
              Total Bookings: {bookings.length}
            </span>
          )}
        </div>

        {/* Empty State Redesign */}
        {bookings.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className='flex flex-col items-center justify-center text-center p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl mt-12'
          >
            <div className='w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10 shadow-inner'>
              <span className='text-3xl opacity-80'>🚘</span>
            </div>
            <h3 className='text-2xl font-bold text-white mb-2'>No Bookings Found</h3>
            <p className='text-slate-400 max-w-md mb-6'>Aapne abhi tak koi luxury ride book nahi ki hai. Agli adventure ka plan karein aur apni manpasand gadi reserve karein!</p>
          </motion.div>
        ) : (
          <div className='space-y-6'>
            {bookings.map((booking, index) => {
              const totalDays = calculateDuration(booking.pickupDate, booking.returnDate)

              return (
                <motion.div 
                  key={booking._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className='relative overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 lg:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:shadow-blue-500/5 hover:border-white/20 transition-all duration-300'
                >
                  <div className='grid grid-cols-1 md:grid-cols-12 gap-8 items-center'>
                    
                    {/* LEFT SIDE: Timeline Layout (Dates) */}
                    <div className='md:col-span-3 flex flex-row md:flex-col justify-between md:justify-center gap-4 relative pl-0 md:pl-6 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-4'>
                      {/* Desktop Vertical Timeline Line */}
                      <div className='hidden md:block absolute left-0 top-4 bottom-4 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 rounded-full' />
                      
                      <div className='flex flex-col'>
                        <span className='text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1'>Pickup Date</span>
                        <span className='text-base font-bold text-white'>{booking.pickupDate.split('T')[0]}</span>
                      </div>

                      <div className='flex flex-col md:mt-4'>
                        <span className='text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1'>Return Date</span>
                        <span className='text-base font-bold text-slate-300'>{booking.returnDate.split('T')[0]}</span>
                      </div>
                    </div>

                    {/* CENTER: Car Image with Zoom Hover Effect */}
                    <div className='md:col-span-4 flex justify-center'>
                      <div className='w-full aspect-video rounded-2xl overflow-hidden border border-white/10 group shadow-lg'>
                        <img 
                          src={booking.car.image} 
                          alt={`${booking.car.brand} ${booking.car.model}`} 
                          className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                        />
                      </div>
                    </div>

                    {/* RIGHT: Booking Details, Location, Price & Duration */}
                    <div className='md:col-span-5 flex flex-col sm:flex-row justify-between gap-6'>
                      
                      {/* Specs */}
                      <div className='flex flex-col justify-between space-y-3'>
                        <div>
                          <div className='flex items-center gap-2 mb-2 flex-wrap'>
                            <span className='text-xs font-semibold tracking-wide bg-white/10 px-2.5 py-1 rounded-md text-slate-300 uppercase'>
                              ID: #{booking._id.slice(-6).toUpperCase()}
                            </span>
                            <span className={`px-3 py-1 text-xs font-bold rounded-full border tracking-wide uppercase transition-all duration-300 ${getStatusStyle(booking.status)}`}>
                              {booking.status || 'pending'}
                            </span>
                          </div>
                          <h2 className='text-xl font-bold text-white group-hover:text-blue-400 transition-colors'>
                            {booking.car.brand} <span className='text-slate-400 font-medium'>{booking.car.model}</span>
                          </h2>
                          <p className='text-xs text-slate-400 mt-1'>
                            {booking.car.year} • {booking.car.category}
                          </p>
                        </div>

                        <div className='flex flex-col space-y-1.5 pt-2'>
                          <div className='flex items-center gap-2 text-slate-300'>
                            <img src={assets.location_icon_colored || assets.location_icon} alt="" className='w-4 h-4 opacity-80' />
                            <span className='text-sm font-medium'>{booking.car.location}</span>
                          </div>
                          <div className='flex items-center gap-2 text-slate-400 text-xs'>
                            <span>Duration:</span>
                            <span className='font-semibold text-blue-400'>{totalDays} {totalDays === 1 ? 'Day' : 'Days'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Pricing block alignment */}
                      <div className='flex flex-row sm:flex-col justify-between sm:justify-end items-end text-right border-t sm:border-t-0 border-white/10 pt-4 sm:pt-0'>
                        <div className='text-left sm:text-right'>
                          <span className='text-xs font-medium text-slate-400 tracking-wider block uppercase mb-1'>Total Investment</span>
                          <h1 className='text-3xl font-black text-white tracking-tight flex items-center gap-0.5 sm:justify-end'>
                            <span className='text-xl text-blue-400 font-bold'>{currency}</span>
                            {booking.price}
                          </h1>
                        </div>
                        <p className='text-[11px] text-slate-500 mt-2 self-end'>
                          Booked on {booking.createdAt ? booking.createdAt.split('T')[0] : 'N/A'}
                        </p>
                      </div>

                    </div>

                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default MyBookings