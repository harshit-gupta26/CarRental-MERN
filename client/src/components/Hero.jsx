// import React, { useState } from 'react'
// import { assets, cityList } from '../assets/assets'
// import { useAppContext } from '../context/AppContext'
// import {motion} from 'motion/react'

// const Hero = () => {

//     const [pickupLocation, setPickupLocation] = useState('')

//     const {pickupDate, setPickupDate, returnDate, setReturnDate, navigate} = useAppContext()

//     const handleSearch = (e)=>{
//         e.preventDefault()
//         navigate('/cars?pickupLocation=' + pickupLocation + '&pickupDate=' + pickupDate + '&returnDate=' + returnDate)
//     }

//   return (
//     <motion.div 
//     initial={{ opacity: 0 }}
//     animate={{ opacity: 1 }}
//     transition={{ duration: 0.8 }}
//     className='h-screen flex flex-col items-center justify-center gap-14 bg-light text-center'>

//         <motion.h1 initial={{ y: 50, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//         className='text-4xl md:text-5xl font-semibold'>Luxury cars on Rent</motion.h1>
      
//       <motion.form
//       initial={{ scale: 0.95, opacity: 0, y: 50 }}
//       animate={{ scale: 1, opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, delay: 0.4 }}

//        onSubmit={handleSearch} className='flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

//         <div className='flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8'>
//             <div className='flex flex-col items-start gap-2'>
//                 <select required value={pickupLocation} onChange={(e)=>setPickupLocation(e.target.value)}>
//                     <option value="">Pickup Location</option>
//                     {cityList.map((city)=> <option key={city} value={city}>{city}</option>)}
//                 </select>
//                 <p className='px-1 text-sm text-gray-500'>{pickupLocation ? pickupLocation : 'Please select location'}</p>
//             </div>
//             <div className='flex flex-col items-start gap-2'>
//                 <label htmlFor='pickup-date'>Pick-up Date</label>
//                 <input value={pickupDate} onChange={e=>setPickupDate(e.target.value)} type="date" id="pickup-date" min={new Date().toISOString().split('T')[0]} className='text-sm text-gray-500' required/>
//             </div>
//             <div className='flex flex-col items-start gap-2'>
//                 <label htmlFor='return-date'>Return Date</label>
//                 <input value={returnDate} onChange={e=>setReturnDate(e.target.value)} type="date" id="return-date" className='text-sm text-gray-500' required/>
//             </div>
            
//         </div>
//             <motion.button 
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className='flex items-center justify-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer'>
//                 <img src={assets.search_icon} alt="search" className='brightness-300'/>
//                 Search
//             </motion.button>
//       </motion.form>

//       <motion.img 
//         initial={{ y: 100, opacity: 0 }}
//        animate={{ y: 0, opacity: 1 }}
//        transition={{ duration: 0.8, delay: 0.6 }}
//       src={assets.main_car} alt="car" className='max-h-74'/>
//     </motion.div>
//   )
// }

// export default Hero








import React from "react";
import { motion } from "motion/react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#060913]">
      {/* Background Grid Pattern (Subtle Luxury Texture) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Background Image with slight scale & zoom visual */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
        style={{
          backgroundImage: `url(${assets.heroImage})`,
        }}
      />

      {/* Cinematic Gradient Overlay (Darker & Richer) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#060913] via-[#060913]/90 to-transparent md:bg-gradient-to-b md:from-[#060913]/95 md:via-[#060913]/80 md:to-[#060913]" />

      {/* Futuristic Neo-Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] bg-indigo-500/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20 min-h-screen flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content (Takes 6 columns) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-6 z-20"
            >
              {/* Premium Badge */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/[0.03] border border-white/10 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6 shadow-inner"
              >
                <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                Premium Luxury Rentals
              </motion.div>

              {/* Heading with Elegant Gradient */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 leading-[1.1] tracking-tight"
              >
                Drive Beyond <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                  Expectations
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-slate-400 text-base md:text-lg max-w-xl leading-relaxed font-medium"
              >
                Discover premium vehicles tailored for your ultimate journey. 
                Experience luxury, seamless performance, and absolute comfort—all crafted into one.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4 mt-8"
              >
                <button
                  onClick={() => navigate("/cars")}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 active:scale-95"
                >
                  Explore Cars
                </button>

                <button
                  onClick={() => navigate("/owner")}
                  className="px-8 py-4 rounded-2xl backdrop-blur-md bg-white/[0.03] border border-white/10 text-slate-200 font-semibold hover:bg-white/[0.08] hover:text-white transition-all duration-300 active:scale-95"
                >
                  Become Host
                </button>
              </motion.div>
            </motion.div>

            {/* Right Side CAR ENHANCED (Takes 6 columns for full 100% visibility) */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end mt-16 lg:mt-0 z-20">
              <div className="relative w-full max-w-[600px] lg:max-w-none group/car">
                
                {/* 1. Cyber Neon Underglow (Car ke theek neeche horizontal glow) */}
                <div className="absolute bottom-6 left-[10%] right-[10%] h-[25px] bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 blur-[25px] rounded-full opacity-80 pointer-events-none group-hover/car:opacity-100 transition-opacity duration-500" />
                
                {/* 2. Soft Ambient Back-Glow (Car ke peeche ka aura) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[70%] bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />

                {/* 3. Main Car Showcase (100% visible, no overlapping cards) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 90,
                    damping: 22,
                    duration: 0.8 
                  }}
                  className="relative cursor-pointer select-none z-10"
                >
                  <img
                    src={assets.main_car}
                    alt="Luxury Premium Car"
                    className="w-full h-auto object-contain filter brightness-110 contrast-[1.02]"
                  />
                </motion.div>

                {/* 4. Luxury Mirror Ground Reflection (Jaisa image me dikh raha hai) */}
                <div className="absolute -bottom-40 left-0 w-full h-40 overflow-hidden pointer-events-none mask-gradient hidden lg:block">
                  <img
                    src={assets.main_car}
                    alt="Reflection"
                    className="w-full h-auto object-contain filter scale-y-[-1] opacity-20 blur-[2px] brightness-75 contrast-[1.05]"
                  />
                  {/* Fade out mask layer for reflection */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/60 to-transparent" />
                </div>

              </div>
            </div>
          </div>

          {/* Enhanced Search Panel Container */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-24 lg:mt-32 max-w-5xl mx-auto w-full relative group"
          >
            {/* Soft border glow on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[32px] blur-xl opacity-60 group-hover:opacity-90 transition duration-500 pointer-events-none" />
            
            <div className="relative backdrop-blur-2xl bg-[#0b0f19]/80 border border-white/10 rounded-[28px] p-6 md:p-8 shadow-2xl shadow-black/60">
              {/* IMPORTANT:
                Apna existing search form yahan paste karo.
                Search functionality ko bilkul change mat karo.
              */}
              <div className="text-center text-slate-400 text-sm font-medium tracking-wide py-4">
                Existing Search Component Here
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;