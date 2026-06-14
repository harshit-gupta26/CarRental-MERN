// import React from 'react'
// import { assets } from '../assets/assets'
// import { useNavigate } from 'react-router-dom'

// const CarCard = ({car}) => {

//     const currency = import.meta.env.VITE_CURRENCY
//     const navigate = useNavigate()

//   return (
//     <div onClick={()=> {navigate(`/car-details/${car._id}`); scrollTo(0,0)}} className='group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500 cursor-pointer'>
      
//       <div className='relative h-48 overflow-hidden'> 
//         <img src={car.image} alt="Car Image" className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'/>

//         {car.isAvaliable && <p className='absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full'>Available Now</p>}

//         <div className='absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg'>
//             <span className='font-semibold'>{currency}{car.pricePerDay}</span>
//             <span className='text-sm text-white/80'> / day</span>
//         </div>
//       </div>

//       <div className='p-4 sm:p-5'>
//         <div className='flex justify-between items-start mb-2'>
//             <div>
//                 <h3 className='text-lg font-medium'>{car.brand} {car.model}</h3>
//                 <p className='text-muted-foreground text-sm'>{car.category} • {car.year}</p>
//             </div>
//         </div>

//         <div className='mt-4 grid grid-cols-2 gap-y-2 text-gray-600'>
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.users_icon} alt="" className='h-4 mr-2'/>
//                 <span>{car.seating_capacity} Seats</span>
//             </div>
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.fuel_icon} alt="" className='h-4 mr-2'/>
//                 <span>{car.fuel_type}</span>
//             </div>
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.car_icon} alt="" className='h-4 mr-2'/>
//                 <span>{car.transmission}</span>
//             </div>
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.location_icon} alt="" className='h-4 mr-2'/>
//                 <span>{car.location}</span>
//             </div>
//         </div>

//       </div>

//     </div>
//   )
// }

// export default CarCard





import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      onClick={() => {
        navigate(`/car-details/${car._id}`);
        scrollTo(0, 0);
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      shadow-[0_10px_40px_rgba(0,0,0,0.35)]
      hover:border-blue-500/30
      transition-all
      duration-500
      cursor-pointer
      "
    >
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={car.image}
          alt="Car"
          className="
          w-full
          h-full
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
          "
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Availability Badge */}
        <div className="absolute top-4 left-4">
          {car.isAvaliable ? (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/20 backdrop-blur-xl">
              Available Now
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-300 border border-red-500/20 backdrop-blur-xl">
              Unavailable
            </span>
          )}
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4">
          <div className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-white text-sm font-medium">
            ⭐ 4.9
          </div>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-4 right-4">
          <div className="bg-blue-600/90 backdrop-blur-xl text-white px-4 py-2 rounded-2xl shadow-lg">
            <span className="font-bold text-lg">
              {currency}
              {car.pricePerDay}
            </span>
            <span className="text-xs text-white/80 ml-1">
              /day
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white">
            {car.brand} {car.model}
          </h3>

          <p className="text-slate-400 text-sm mt-1">
            {car.category} • {car.year}
          </p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-slate-300 text-sm">
            <img
              src={assets.users_icon}
              alt=""
              className="h-4 opacity-80"
            />
            <span>{car.seating_capacity} Seats</span>
          </div>

          <div className="flex items-center gap-2 text-slate-300 text-sm">
            <img
              src={assets.fuel_icon}
              alt=""
              className="h-4 opacity-80"
            />
            <span>{car.fuel_type}</span>
          </div>

          <div className="flex items-center gap-2 text-slate-300 text-sm">
            <img
              src={assets.car_icon}
              alt=""
              className="h-4 opacity-80"
            />
            <span>{car.transmission}</span>
          </div>

          <div className="flex items-center gap-2 text-slate-300 text-sm truncate">
            <img
              src={assets.location_icon}
              alt=""
              className="h-4 opacity-80"
            />
            <span className="truncate">
              {car.location}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 my-5" />

        {/* Button */}
        <button
          className="
          w-full
          py-3
          rounded-2xl
          bg-blue-600
          hover:bg-blue-500
          text-white
          font-medium
          transition-all
          duration-300
          hover:scale-[1.02]
          "
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default CarCard;


