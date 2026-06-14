// import React, { useEffect, useState } from 'react'
// import Title from '../components/Title'
// import { assets, dummyCarData } from '../assets/assets'
// import CarCard from '../components/CarCard'
// import { useSearchParams } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import { motion } from 'motion/react'

// const Cars = () => {

//   // getting search params from url
//   const [searchParams] = useSearchParams()
//   const pickupLocation = searchParams.get('pickupLocation')
//   const pickupDate = searchParams.get('pickupDate')
//   const returnDate = searchParams.get('returnDate')

//   const {cars, axios} = useAppContext()

//   const [input, setInput] = useState('')

//   const isSearchData = pickupLocation && pickupDate && returnDate
//   const [filteredCars, setFilteredCars] = useState([])

//   const applyFilter = async ()=>{
     
//     if(input === ''){
//       setFilteredCars(cars)
//       return null
//     }

//     const filtered = cars.slice().filter((car)=>{
//       return car.brand.toLowerCase().includes(input.toLowerCase())
//       || car.model.toLowerCase().includes(input.toLowerCase())  
//       || car.category.toLowerCase().includes(input.toLowerCase())  
//       || car.transmission.toLowerCase().includes(input.toLowerCase())
//     })
//     setFilteredCars(filtered)
//   }

//   const searchCarAvailablity = async () =>{
//     const {data} = await axios.post('/api/bookings/check-availability', {location: pickupLocation, pickupDate, returnDate})
//     if (data.success) {
//       setFilteredCars(data.availableCars)
//       if(data.availableCars.length === 0){
//         toast('No cars available')
//       }
//       return null
//     }
//   }

//   useEffect(()=>{
//     isSearchData && searchCarAvailablity()
//   },[])

//   useEffect(()=>{
//     cars.length > 0 && !isSearchData && applyFilter()
//   },[input, cars])

//   return (
//     <div>

//       <motion.div 
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease: 'easeOut' }}

//       className='flex flex-col items-center py-20 bg-light max-md:px-4'>
//         <Title title='Available Cars' subTitle='Browse our selection of premium vehicles available for your next adventure'/>

//         <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3, duration: 0.5 }}

//         className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
//           <img src={assets.search_icon} alt="" className='w-4.5 h-4.5 mr-2'/>

//           <input onChange={(e)=> setInput(e.target.value)} value={input} type="text" placeholder='Search by make, model, or features' className='w-full h-full outline-none text-gray-500'/>

//           <img src={assets.filter_icon} alt="" className='w-4.5 h-4.5 ml-2'/>
//         </motion.div>
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.6, duration: 0.5 }}

//       className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
//         <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {filteredCars.length} Cars</p>

//         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
//           {filteredCars.map((car, index)=> (
//             <motion.div key={index}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 * index, duration: 0.4 }}
//             >
//               <CarCard car={car}/>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>

//     </div>
//   )
// }

// export default Cars






// import React, { useEffect, useState } from "react";
// import Title from "../components/Title";
// import { assets } from "../assets/assets";
// import CarCard from "../components/CarCard";
// import { useSearchParams } from "react-router-dom";
// import { useAppContext } from "../context/AppContext";
// import toast from "react-hot-toast";
// import { motion } from "motion/react";

// const Cars = () => {
//   const [searchParams] = useSearchParams();

//   const pickupLocation = searchParams.get("pickupLocation");
//   const pickupDate = searchParams.get("pickupDate");
//   const returnDate = searchParams.get("returnDate");

//   const { cars, axios } = useAppContext();

//   const [input, setInput] = useState("");
//   const [brandFilter, setBrandFilter] = useState("");
//   const [fuelFilter, setFuelFilter] = useState("");

//   const isSearchData =
//     pickupLocation && pickupDate && returnDate;

//   const [filteredCars, setFilteredCars] = useState([]);

//   const searchCarAvailablity = async () => {
//     try {
//       const { data } = await axios.post(
//         "/api/bookings/check-availability",
//         {
//           location: pickupLocation,
//           pickupDate,
//           returnDate,
//         }
//       );

//       if (data.success) {
//         setFilteredCars(data.availableCars);

//         if (data.availableCars.length === 0) {
//           toast("No cars available");
//         }
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const applyFilter = () => {
//     let filtered = [...cars];

//     if (input) {
//       filtered = filtered.filter(
//         (car) =>
//           car.brand
//             .toLowerCase()
//             .includes(input.toLowerCase()) ||
//           car.model
//             .toLowerCase()
//             .includes(input.toLowerCase()) ||
//           car.category
//             .toLowerCase()
//             .includes(input.toLowerCase()) ||
//           car.transmission
//             .toLowerCase()
//             .includes(input.toLowerCase())
//       );
//     }

//     if (brandFilter) {
//       filtered = filtered.filter((car) =>
//         car.brand
//           .toLowerCase()
//           .includes(brandFilter.toLowerCase())
//       );
//     }

//     if (fuelFilter) {
//       filtered = filtered.filter(
//         (car) =>
//           car.fuel_type?.toLowerCase() ===
//           fuelFilter.toLowerCase()
//       );
//     }

//     setFilteredCars(filtered);
//   };

//   useEffect(() => {
//     if (isSearchData) {
//       searchCarAvailablity();
//     }
//   }, []);

//   useEffect(() => {
//     if (!isSearchData && cars.length > 0) {
//       applyFilter();
//     }
//   }, [cars, input, brandFilter, fuelFilter]);

//   return (
//     <div className="min-h-screen bg-[#0F172A] text-white">
//       {/* Hero Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="py-20 px-6"
//       >
//         <div className="max-w-7xl mx-auto flex flex-col items-center">
//           <Title
//             title="Premium Fleet Collection"
//             subTitle="Explore luxury vehicles tailored for every journey."
//           />

//           {/* Search */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="
//               flex
//               items-center
//               bg-white/5
//               backdrop-blur-xl
//               border
//               border-white/10
//               px-5
//               mt-8
//               max-w-2xl
//               w-full
//               h-14
//               rounded-2xl
//             "
//           >
//             <img
//               src={assets.search_icon}
//               alt=""
//               className="w-4 h-4 mr-3 opacity-70"
//             />

//             <input
//               value={input}
//               onChange={(e) =>
//                 setInput(e.target.value)
//               }
//               type="text"
//               placeholder="Search by make, model, category..."
//               className="
//                 w-full
//                 bg-transparent
//                 outline-none
//                 text-slate-300
//                 placeholder:text-slate-500
//               "
//             />

//             <img
//               src={assets.filter_icon}
//               alt=""
//               className="w-4 h-4 opacity-70"
//             />
//           </motion.div>
//         </div>
//       </motion.div>

//       {/* Content */}
//       <div className="px-6 md:px-10 lg:px-16 pb-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Cars Count */}
//           <div
//             className="
//               inline-flex
//               items-center
//               px-4
//               py-2
//               rounded-full
//               bg-white/5
//               border
//               border-white/10
//               text-slate-300
//               mb-8
//             "
//           >
//             Showing {filteredCars.length} Cars
//           </div>

//           {/* Layout */}
//           <div className="grid lg:grid-cols-[280px_1fr] gap-8">
//             {/* Sidebar */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="
//                 sticky
//                 top-24
//                 h-fit
//                 rounded-3xl
//                 bg-white/5
//                 backdrop-blur-xl
//                 border
//                 border-white/10
//                 p-6
//               "
//             >
//               <h3 className="text-lg font-semibold mb-6">
//                 Filters
//               </h3>

//               <div className="space-y-5">
//                 {/* Brand */}
//                 <div>
//                   <label className="text-sm text-slate-400">
//                     Brand
//                   </label>

//                   <input
//                     value={brandFilter}
//                     onChange={(e) =>
//                       setBrandFilter(e.target.value)
//                     }
//                     type="text"
//                     placeholder="BMW, Audi..."
//                     className="
//                       mt-2
//                       w-full
//                       rounded-xl
//                       bg-white/5
//                       border
//                       border-white/10
//                       px-4
//                       py-3
//                       outline-none
//                     "
//                   />
//                 </div>

//                 {/* Fuel */}
//                 <div>
//                   <label className="text-sm text-slate-400">
//                     Fuel Type
//                   </label>

//                   <select
//                     value={fuelFilter}
//                     onChange={(e) =>
//                       setFuelFilter(e.target.value)
//                     }
//                     className="
//                       mt-2
//                       w-full
//                       rounded-xl
//                       bg-white/5
//                       border
//                       border-white/10
//                       px-4
//                       py-3
//                       outline-none
//                     "
//                   >
//                     <option value="">
//                       All Fuel Types
//                     </option>
//                     <option value="Petrol">
//                       Petrol
//                     </option>
//                     <option value="Diesel">
//                       Diesel
//                     </option>
//                     <option value="Electric">
//                       Electric
//                     </option>
//                     <option value="CNG">CNG</option>
//                   </select>
//                 </div>

//                 {/* Reset */}
//                 <button
//                   onClick={() => {
//                     setInput("");
//                     setBrandFilter("");
//                     setFuelFilter("");
//                   }}
//                   className="
//                     w-full
//                     py-3
//                     rounded-xl
//                     bg-blue-600
//                     hover:bg-blue-500
//                     transition-all
//                   "
//                 >
//                   Reset Filters
//                 </button>
//               </div>
//             </motion.div>

//             {/* Cars Grid */}
//             <div>
//               {filteredCars.length > 0 ? (
//                 <div
//                   className="
//                     grid
//                     grid-cols-1
//                     md:grid-cols-2
//                     xl:grid-cols-3
//                     2xl:grid-cols-4
//                     gap-8
//                   "
//                 >
//                   {filteredCars.map((car, index) => (
//                     <motion.div
//                       key={car._id}
//                       initial={{
//                         opacity: 0,
//                         y: 20,
//                       }}
//                       animate={{
//                         opacity: 1,
//                         y: 0,
//                       }}
//                       transition={{
//                         delay: index * 0.05,
//                       }}
//                     >
//                       <CarCard car={car} />
//                     </motion.div>
//                   ))}
//                 </div>
//               ) : (
//                 <div
//                   className="
//                     rounded-3xl
//                     bg-white/5
//                     border
//                     border-white/10
//                     p-12
//                     text-center
//                   "
//                 >
//                   <h3 className="text-2xl font-bold">
//                     No Vehicles Found
//                   </h3>

//                   <p className="text-slate-400 mt-2">
//                     Try changing your filters.
//                   </p>

//                   <button
//                     onClick={() => {
//                       setInput("");
//                       setBrandFilter("");
//                       setFuelFilter("");
//                     }}
//                     className="
//                       mt-6
//                       px-6
//                       py-3
//                       rounded-xl
//                       bg-blue-600
//                       hover:bg-blue-500
//                     "
//                   >
//                     Reset Filters
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cars;






import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CarCard from "../components/CarCard";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "motion/react";

const Cars = () => {
  const [searchParams] = useSearchParams();

  const pickupLocation = searchParams.get("pickupLocation");
  const pickupDate = searchParams.get("pickupDate");
  const returnDate = searchParams.get("returnDate");

  const { cars, axios } = useAppContext();

  const [input, setInput] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [fuelFilter, setFuelFilter] = useState("");

  const isSearchData = pickupLocation && pickupDate && returnDate;
  const [filteredCars, setFilteredCars] = useState([]);

  const searchCarAvailablity = async () => {
    try {
      const { data } = await axios.post(
        "/api/bookings/check-availability",
        {
          location: pickupLocation,
          pickupDate,
          returnDate,
        }
      );

      if (data.success) {
        setFilteredCars(data.availableCars);

        if (data.availableCars.length === 0) {
          toast("No cars available for these dates");
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const applyFilter = () => {
    let filtered = [...cars];

    if (input) {
      filtered = filtered.filter(
        (car) =>
          car.brand.toLowerCase().includes(input.toLowerCase()) ||
          car.model.toLowerCase().includes(input.toLowerCase()) ||
          car.category.toLowerCase().includes(input.toLowerCase()) ||
          car.transmission.toLowerCase().includes(input.toLowerCase())
      );
    }

    if (brandFilter) {
      filtered = filtered.filter((car) =>
        car.brand.toLowerCase().includes(brandFilter.toLowerCase())
      );
    }

    if (fuelFilter) {
      filtered = filtered.filter(
        (car) => car.fuel_type?.toLowerCase() === fuelFilter.toLowerCase()
      );
    }

    setFilteredCars(filtered);
  };

  useEffect(() => {
    if (isSearchData) {
      searchCarAvailablity();
    }
  }, []);

  useEffect(() => {
    if (!isSearchData && cars.length > 0) {
      applyFilter();
    }
  }, [cars, input, brandFilter, fuelFilter]);

  return (
    <div className="min-h-screen bg-[#060A14] text-white relative overflow-hidden">
      
      {/* Ambient background decorative glow lights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-600/5 blur-[180px] rounded-full pointer-events-none" />

      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-24 pb-16 px-6 relative z-10"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <Title
            title="Premium Fleet Collection"
            subTitle="Explore luxury vehicles tailored for every journey."
          />

          {/* Search Bar Wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center bg-slate-900/60 backdrop-blur-xl border border-slate-800 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/10 px-5 mt-10 max-w-2xl w-full h-14 rounded-2xl shadow-xl transition-all duration-300 group"
          >
            <img
              src={assets.search_icon}
              alt="Search"
              className="w-4 h-4 mr-3 opacity-50 group-focus-within:opacity-100 transition-opacity"
            />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              type="text"
              placeholder="Search by make, model, category..."
              className="w-full bg-transparent outline-none text-slate-200 placeholder:text-slate-500 text-sm tracking-wide"
            />
            <img
              src={assets.filter_icon}
              alt="Filter"
              className="w-4 h-4 opacity-50 cursor-pointer hover:opacity-100 transition-opacity"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content Layout */}
      <div className="px-6 md:px-10 lg:px-16 pb-32 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Top Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800/80 text-xs font-medium tracking-wide text-indigo-400 shadow-sm backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2 animate-pulse" />
              Showing {filteredCars.length} Available Vehicles
            </div>

            {/* Clear Filters active pills trigger */}
            {(brandFilter || fuelFilter || input) && (
              <button 
                onClick={() => { setInput(""); setBrandFilter(""); setFuelFilter(""); }}
                className="text-xs text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer underline underline-offset-4"
              >
                Clear all active filters
              </button>
            )}
          </div>

          {/* Grid Engine */}
          <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">
            
            {/* Filter Sidebar Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-28 h-fit rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/60">
                <h3 className="text-sm uppercase tracking-wider font-bold text-slate-200">
                  Filters Engine
                </h3>
                <i className="ri-equalizer-line text-slate-400"></i>
              </div>

              <div className="space-y-6">
                {/* Brand Selection Input */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-400 block mb-2">
                    Brand / Manufacturer
                  </label>
                  <div className="relative">
                    <input
                      value={brandFilter}
                      onChange={(e) => setBrandFilter(e.target.value)}
                      type="text"
                      placeholder="e.g. BMW, Audi, Tesla"
                      className="w-full text-sm rounded-xl bg-slate-950/60 border border-slate-800 focus:border-indigo-500/50 px-4 py-3 outline-none text-slate-200 placeholder:text-slate-600 transition-all"
                    />
                  </div>
                </div>

                {/* Fuel SelectorDropdown */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-400 block mb-2">
                    Fuel Technology
                  </label>
                  <select
                    value={fuelFilter}
                    onChange={(e) => setFuelFilter(e.target.value)}
                    className="w-full text-sm rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 px-4 py-3 outline-none text-slate-300 cursor-pointer transition-all"
                  >
                    <option value="" className="bg-slate-950">All Propulsion Systems</option>
                    <option value="Petrol" className="bg-slate-950">Petrol Engine</option>
                    <option value="Diesel" className="bg-slate-950">Diesel Turbo</option>
                    <option value="Electric" className="bg-slate-950">Pure Electric (EV)</option>
                    <option value="CNG" className="bg-slate-950">CNG Eco</option>
                  </select>
                </div>

                {/* Dynamic Neon Reset Action Button */}
                <button
                  onClick={() => {
                    setInput("");
                    setBrandFilter("");
                    setFuelFilter("");
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs uppercase tracking-widest font-bold shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all duration-200 cursor-pointer mt-2"
                >
                  Reset Engine Filters
                </button>
              </div>
            </motion.div>

            {/* Fleet Cards Grid Display Output */}
            <div>
              {filteredCars.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                  {filteredCars.map((car, index) => (
                    <motion.div
                      key={car._id}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: index * 0.04 }}
                    >
                      <CarCard car={car} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                /* Sleek Empty State Response */
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl bg-slate-900/20 border border-slate-800/80 p-16 text-center shadow-xl backdrop-blur-md"
                >
                  <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                    <i className="ri-car-line text-2xl text-slate-500"></i>
                  </div>
                  <h3 className="text-xl font-bold text-slate-200">
                    No Vehicles Found Match
                  </h3>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2 leading-relaxed">
                    We couldn't find any premium configurations matching your precise inputs. Modify filters to update results.
                  </p>
                  <button
                    onClick={() => { setInput(""); setBrandFilter(""); setFuelFilter(""); }}
                    className="mt-6 px-6 py-2.5 rounded-xl border border-slate-700 hover:border-slate-400 hover:bg-slate-900/60 transition-all text-xs uppercase tracking-wider font-semibold text-slate-300"
                  >
                    Restore Full Fleet
                  </button>
                </motion.div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Cars;