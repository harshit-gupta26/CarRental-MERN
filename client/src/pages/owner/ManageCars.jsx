// import React, { useEffect, useState } from 'react'
// import { assets} from '../../assets/assets'
// import Title from '../../components/owner/Title'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const ManageCars = () => {

//   const {isOwner, axios, currency} = useAppContext()

//   const [cars, setCars] = useState([])

//   const fetchOwnerCars = async ()=>{
//     try {
//       const {data} = await axios.get('/api/owner/cars')
//       if(data.success){
//         setCars(data.cars)
//       }else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const toggleAvailability = async (carId)=>{
//     try {
//       const {data} = await axios.post('/api/owner/toggle-car', {carId})
//       if(data.success){
//         toast.success(data.message)
//         fetchOwnerCars()
//       }else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const deleteCar = async (carId)=>{
//     try {

//       const confirm = window.confirm('Are you sure you want to delete this car?')

//       if(!confirm) return null

//       const {data} = await axios.post('/api/owner/delete-car', {carId})
//       if(data.success){
//         toast.success(data.message)
//         fetchOwnerCars()
//       }else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(()=>{
//     isOwner && fetchOwnerCars()
//   },[isOwner])

//   return (
//     <div className='px-4 pt-10 md:px-10 w-full'>
      
//       <Title title="Manage Cars" subTitle="View all listed cars, update their details, or remove them from the booking platform."/>

//       <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>

//         <table className='w-full border-collapse text-left text-sm text-gray-600'>
//           <thead className='text-gray-500'>
//             <tr>
//               <th className="p-3 font-medium">Car</th>
//               <th className="p-3 font-medium max-md:hidden">Category</th>
//               <th className="p-3 font-medium">Price</th>
//               <th className="p-3 font-medium max-md:hidden">Status</th>
//               <th className="p-3 font-medium">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {cars.map((car, index)=>(
//               <tr key={index} className='border-t border-borderColor'>

//                 <td className='p-3 flex items-center gap-3'>
//                   <img src={car.image} alt="" className="h-12 w-12 aspect-square rounded-md object-cover"/>
//                   <div className='max-md:hidden'>
//                     <p className='font-medium'>{car.brand} {car.model}</p>
//                     <p className='text-xs text-gray-500'>{car.seating_capacity} • {car.transmission}</p>
//                   </div>
//                 </td>

//                 <td className='p-3 max-md:hidden'>{car.category}</td>
//                 <td className='p-3'>{currency}{car.pricePerDay}/day</td>

//                 <td className='p-3 max-md:hidden'>
//                   <span className={`px-3 py-1 rounded-full text-xs ${car.isAvaliable ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
//                     {car.isAvaliable ? "Available" : "Unavailable" }
//                   </span>
//                 </td>

//                 <td className='flex items-center p-3'>

//                   <img onClick={()=> toggleAvailability(car._id)} src={car.isAvaliable ? assets.eye_close_icon : assets.eye_icon} alt="" className='cursor-pointer'/>

//                   <img onClick={()=> deleteCar(car._id)} src={assets.delete_icon} alt="" className='cursor-pointer'/>
//                 </td>

//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>

//     </div>
//   )
// }

// export default ManageCars



import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from "motion/react";

const ManageCars = () => {

  const { isOwner, axios, currency } = useAppContext()
  const [cars, setCars] = useState([])

  const fetchOwnerCars = async () => {
    try {
      const { data } = await axios.get('/api/owner/cars')
      if (data.success) {
        setCars(data.cars)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post('/api/owner/toggle-car', { carId })
      if (data.success) {
        toast.success(data.message)
        fetchOwnerCars()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const deleteCar = async (carId) => {
    try {
      const confirm = window.confirm('Are you sure you want to delete this car?')
      if (!confirm) return null

      const { data } = await axios.post('/api/owner/delete-car', { carId })
      if (data.success) {
        toast.success(data.message)
        fetchOwnerCars()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    isOwner && fetchOwnerCars()
  }, [isOwner])

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-6 md:px-10 py-10 w-full relative overflow-hidden [color-scheme:dark]">
      
      {/* Background Ambient Glow Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Header Controls Area */}
      <div className="relative z-10">
        <Title 
          title="Manage Cars" 
          subTitle="View all listed cars, update their availability parameters, or remove assets from the live booking ecosystem."
        />
      </div>

      {/* Empty State Layout */}
      {cars.length === 0 ? (
        <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-16 text-center mt-8 max-w-5xl mx-auto shadow-2xl">
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📦</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">No Cars Found</h2>
          <p className="text-slate-400 mt-2 max-w-sm mx-auto">
            Aapke platform inventory me filhal koi gaadi nahi hai. Ek nayi luxury vehicle add karke shuru karein.
          </p>
        </div>
      ) : (
        /* Luxury Car Cards Architecture Grid Layout */
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-8 w-full">
          {cars.map((car, index) => (
            <motion.div
              key={car._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:border-white/20 transition-all duration-500 flex flex-col justify-between"
            >
              
              {/* Card Thumbnail / Media Section */}
              <div className="relative overflow-hidden aspect-video w-full bg-slate-900 border-b border-white/5">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide border backdrop-blur-md uppercase ${
                      car.isAvaliable
                        ? "bg-green-500/20 text-green-300 border-green-500/30"
                        : "bg-red-500/20 text-red-300 border-red-500/30"
                    }`}
                  >
                    {car.isAvaliable ? "Available" : "Unavailable"}
                  </span>
                </div>
              </div>

              {/* Core Body Container */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta Brand Header */}
                  <h2 className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
                    {car.brand} <span className="text-slate-400 font-medium">{car.model}</span>
                  </h2>
                  <p className="text-xs font-semibold tracking-wider text-slate-500 mt-1 uppercase">
                    {car.category} Classification
                  </p>

                  {/* Specifications Technical Matrix Grid */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-5 text-xs text-slate-300 font-medium bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="opacity-80">⚙️</span> <span>{car.transmission}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="opacity-80">👥</span> <span>{car.seating_capacity} Seats</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="opacity-80">📍</span> <span className="truncate">{car.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="opacity-80">📅</span> <span>Year {car.year}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing Block Matrix */}
                <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center shadow-inner">
                  <div>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Daily Rental Price</p>
                    <h3 className="text-2xl font-black text-blue-400 tracking-tight mt-0.5">
                      <span className="text-base mr-0.5 font-bold">{currency}</span>
                      {car.pricePerDay?.toLocaleString()}
                    </h3>
                  </div>
                  <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded-md font-bold uppercase tracking-wide">
                    Rate Sheet
                  </span>
                </div>

                {/* Action System Interactive Controllers */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10 gap-4">
                  {/* Toggle Mechanism Control Button */}
                  <button
                    onClick={() => toggleAvailability(car._id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/10 hover:border-blue-500/30 font-semibold text-xs tracking-wide uppercase transition-all duration-200 cursor-pointer"
                  >
                    <img
                      src={car.isAvaliable ? assets.eye_close_icon : assets.eye_icon}
                      alt="Visibility State Icon"
                      className="w-4 h-4 object-contain brightness-200"
                    />
                    <span>Toggle</span>
                  </button>

                  {/* Absolute Delete Action Controller Button */}
                  <button
                    onClick={() => deleteCar(car._id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/10 hover:border-red-500/30 font-semibold text-xs tracking-wide uppercase transition-all duration-200 cursor-pointer"
                  >
                    <img
                      src={assets.delete_icon}
                      alt="Destruction Icon Handler"
                      className="w-4 h-4 object-contain brightness-150"
                    />
                    <span>Delete</span>
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>
      )}

    </div>
  )
}

export default ManageCars;