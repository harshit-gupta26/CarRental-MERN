// import React, { useState } from 'react'
// import Title from '../../components/owner/Title'
// import { assets } from '../../assets/assets'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const AddCar = () => {

//   const {axios, currency} = useAppContext()

//   const [image, setImage] = useState(null)
//   const [car, setCar] = useState({
//     brand: '',
//     model: '',
//     year: 0,
//     pricePerDay: 0,
//     category: '',
//     transmission: '',
//     fuel_type: '',
//     seating_capacity: 0,
//     location: '',
//     description: '',
//   })

//   const [isLoading, setIsLoading] = useState(false)
//   const onSubmitHandler = async (e)=>{
//     e.preventDefault()
//     if(isLoading) return null

//     setIsLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('image', image)
//       formData.append('carData', JSON.stringify(car))

//       const {data} = await axios.post('/api/owner/add-car', formData)

//       if(data.success){
//         toast.success(data.message)
//         setImage(null)
//         setCar({
//           brand: '',
//           model: '',
//           year: 0,
//           pricePerDay: 0,
//           category: '',
//           transmission: '',
//           fuel_type: '',
//           seating_capacity: 0,
//           location: '',
//           description: '',
//         })
//       }else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }finally{
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='px-4 py-10 md:px-10 flex-1'>

//       <Title title="Add New Car" subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications."/>

//       <form onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>

//         {/* Car Image */}
//         <div className='flex items-center gap-2 w-full'>
//           <label htmlFor="car-image">
//             <img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" className='h-14 rounded cursor-pointer'/>
//             <input type="file" id="car-image" accept="image/*" hidden onChange={e=> setImage(e.target.files[0])}/>
//           </label>
//           <p className='text-sm text-gray-500'>Upload a picture of your car</p>
//         </div>

//         {/* Car Brand & Model */}
//         <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
//           <div className='flex flex-col w-full'>
//             <label>Brand</label>
//             <input type="text" placeholder="e.g. BMW, Mercedes, Audi..." required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.brand} onChange={e=> setCar({...car, brand: e.target.value})}/>
//           </div>
//           <div className='flex flex-col w-full'>
//             <label>Model</label>
//             <input type="text" placeholder="e.g. X5, E-Class, M4..." required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.model} onChange={e=> setCar({...car, model: e.target.value})}/>
//           </div>
          
//         </div>

//         {/* Car Year, Price, Category */}
//         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
//           <div className='flex flex-col w-full'>
//             <label>Year</label>
//             <input type="number" placeholder="2025" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.year} onChange={e=> setCar({...car, year: e.target.value})}/>
//           </div>
//           <div className='flex flex-col w-full'>
//             <label>Daily Price ({currency})</label>
//             <input type="number" placeholder="100" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.pricePerDay} onChange={e=> setCar({...car, pricePerDay: e.target.value})}/>
//           </div>
//           <div className='flex flex-col w-full'>
//             <label>Category</label>
//             <select onChange={e=> setCar({...car, category: e.target.value})} value={car.category} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select a category</option>
//               <option value="Sedan">Sedan</option>
//               <option value="SUV">SUV</option>
//               <option value="Van">Van</option>
//             </select>
//           </div>
//         </div>

//          {/* Car Transmission, Fuel Type, Seating Capacity */}
//         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
//           <div className='flex flex-col w-full'>
//             <label>Transmission</label>
//             <select onChange={e=> setCar({...car, transmission: e.target.value})} value={car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select a transmission</option>
//               <option value="Automatic">Automatic</option>
//               <option value="Manual">Manual</option>
//               <option value="Semi-Automatic">Semi-Automatic</option>
//             </select>
//           </div>
//           <div className='flex flex-col w-full'>
//             <label>Fuel Type</label>
//             <select onChange={e=> setCar({...car, fuel_type: e.target.value})} value={car.fuel_type} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select a fuel type</option>
//               <option value="Gas">Gas</option>
//               <option value="Diesel">Diesel</option>
//               <option value="Petrol">Petrol</option>
//               <option value="Electric">Electric</option>
//               <option value="Hybrid">Hybrid</option>
//             </select>
//           </div>
//           <div className='flex flex-col w-full'>
//             <label>Seating Capacity</label>
//             <input type="number" placeholder="4" required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.seating_capacity} onChange={e=> setCar({...car, seating_capacity: e.target.value})}/>
//           </div>
//         </div>

//          {/* Car Location */}
//          <div className='flex flex-col w-full'>
//             <label>Location</label>
//             <select onChange={e=> setCar({...car, location: e.target.value})} value={car.location} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select a location</option>
//               <option value="New York">New York</option>
//               <option value="Los Angeles">Los Angeles</option>
//               <option value="Houston">Houston</option>
//               <option value="Chicago">Chicago</option>
//             </select>
//          </div>
//         {/* Car Description */}
//          <div className='flex flex-col w-full'>
//             <label>Description</label>
//             <textarea rows={5} placeholder="e.g. A luxurious SUV with a spacious interior and a powerful engine." required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.description} onChange={e=> setCar({...car, description: e.target.value})}></textarea>
//           </div>

//         <button className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'>
//           <img src={assets.tick_icon} alt="" />
//           {isLoading ? 'Listing...' : 'List Your Car'}
//         </button>


//       </form>

//     </div>
//   )
// }

// export default AddCar






import React, { useState } from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from "motion/react";

const AddCar = () => {

  const { axios, currency } = useAppContext()

  const [image, setImage] = useState(null)
  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: 0,
    location: '',
    description: '',
  })

  const [isLoading, setIsLoading] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    if (isLoading) return null

    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('carData', JSON.stringify(car))

      const { data } = await axios.post('/api/owner/add-car', formData)

      if (data.success) {
        toast.success(data.message)
        setImage(null)
        setCar({
          brand: '',
          model: '',
          year: 0,
          pricePerDay: 0,
          category: '',
          transmission: '',
          fuel_type: '',
          seating_capacity: 0,
          location: '',
          description: '',
        })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const inputClass = `
    w-full
    bg-white/5
    border
    border-white/10
    rounded-2xl
    px-4
    py-3
    mt-2
    outline-none
    text-white
    placeholder:text-slate-500
    focus:border-blue-500
    focus:ring-4
    focus:ring-blue-500/20
    transition-all
  `;

  return (
    <div className="flex-1 min-h-screen bg-[#0F172A] text-white px-6 md:px-10 py-10 overflow-x-hidden [color-scheme:dark]">
      
      {/* Background Ambient Glow Layer */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-20 left-20 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <Title title="Add New Car" subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications." />

      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-8 max-w-5xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 space-y-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
      >
        {/* Upload Section Wrapper */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">Media Gallery</h3>
          <div className="flex items-center gap-5 p-5 rounded-3xl bg-white/5 border border-white/10 w-full sm:w-max">
            <label htmlFor="car-image">
              <img 
                src={image ? URL.createObjectURL(image) : assets.upload_icon} 
                alt="Upload Preview" 
                className="h-28 w-28 object-cover rounded-3xl border border-white/10 cursor-pointer hover:scale-105 transition-all duration-300"
              />
              <input type="file" id="car-image" accept="image/*" hidden onChange={e => setImage(e.target.files[0])} />
            </label>
            <div>
              <p className="text-sm font-medium text-white">Upload a picture of your car</p>
              <p className="text-xs text-slate-400 mt-1">Supports JPEG, PNG, or WEBP high-res renders.</p>
            </div>
          </div>
        </div>

        {/* Core Identity Grid: Brand + Model */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">Vehicle Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Brand</label>
              <input 
                type="text" 
                placeholder="e.g. BMW, Mercedes, Audi..." 
                required 
                className={inputClass} 
                value={car.brand} 
                onChange={e => setCar({ ...car, brand: e.target.value })} 
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Model</label>
              <input 
                type="text" 
                placeholder="e.g. X5, E-Class, M4..." 
                required 
                className={inputClass} 
                value={car.model} 
                onChange={e => setCar({ ...car, model: e.target.value })} 
              />
            </div>
          </div>
        </div>

        {/* Logistics Grid: Year + Price + Category */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">Pricing & Classification</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Year</label>
              <input 
                type="number" 
                placeholder="2026" 
                required 
                className={inputClass} 
                value={car.year || ''} 
                onChange={e => setCar({ ...car, year: e.target.value })} 
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Daily Price ({currency})</label>
              <input 
                type="number" 
                placeholder="100" 
                required 
                className={inputClass} 
                value={car.pricePerDay || ''} 
                onChange={e => setCar({ ...car, pricePerDay: e.target.value })} 
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Category</label>
              <select 
                onChange={e => setCar({ ...car, category: e.target.value })} 
                value={car.category} 
                className={inputClass}
              >
                <option value="" className="bg-[#1E293B]">Select a category</option>
                <option value="Sedan" className="bg-[#1E293B]">Sedan</option>
                <option value="SUV" className="bg-[#1E293B]">SUV</option>
                <option value="Van" className="bg-[#1E293B]">Van</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mechanics Grid: Transmission, Fuel Type, Seating Capacity */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Transmission</label>
              <select 
                onChange={e => setCar({ ...car, transmission: e.target.value })} 
                value={car.transmission} 
                className={inputClass}
              >
                <option value="" className="bg-[#1E293B]">Select a transmission</option>
                <option value="Automatic" className="bg-[#1E293B]">Automatic</option>
                <option value="Manual" className="bg-[#1E293B]">Manual</option>
                <option value="Semi-Automatic" className="bg-[#1E293B]">Semi-Automatic</option>
              </select>
            </div>
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Fuel Type</label>
              <select 
                onChange={e => setCar({ ...car, fuel_type: e.target.value })} 
                value={car.fuel_type} 
                className={inputClass}
              >
                <option value="" className="bg-[#1E293B]">Select a fuel type</option>
                <option value="Gas" className="bg-[#1E293B]">Gas</option>
                <option value="Diesel" className="bg-[#1E293B]">Diesel</option>
                <option value="Petrol" className="bg-[#1E293B]">Petrol</option>
                <option value="Electric" className="bg-[#1E293B]">Electric</option>
                <option value="Hybrid" className="bg-[#1E293B]">Hybrid</option>
              </select>
            </div>
            <div className="flex flex-col w-full">
              <label className="text-slate-300 font-medium">Seating Capacity</label>
              <input 
                type="number" 
                placeholder="4" 
                required 
                className={inputClass} 
                value={car.seating_capacity || ''} 
                onChange={e => setCar({ ...car, seating_capacity: e.target.value })} 
              />
            </div>
          </div>
        </div>

        {/* Location Section */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">Regional Operations</h3>
          <div className="flex flex-col w-full">
            <label className="text-slate-300 font-medium">Location</label>
            <select 
              onChange={e => setCar({ ...car, location: e.target.value })} 
              value={car.location} 
              className={inputClass}
            >
              <option value="" className="bg-[#1E293B]">Select a location</option>
              <option value="New York" className="bg-[#1E293B]">New York</option>
              <option value="Los Angeles" className="bg-[#1E293B]">Los Angeles</option>
              <option value="Houston" className="bg-[#1E293B]">Houston</option>
              <option value="Chicago" className="bg-[#1E293B]">Chicago</option>
            </select>
          </div>
        </div>

        {/* Telemetry/Description Area */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">Public Statement</h3>
          <div className="flex flex-col w-full">
            <label className="text-slate-300 font-medium">Description</label>
            <textarea 
              rows={6} 
              placeholder="e.g. A luxurious SUV with a spacious interior and a powerful engine." 
              required 
              className={inputClass} 
              value={car.description} 
              onChange={e => setCar({ ...car, description: e.target.value })}
            />
          </div>
        </div>

        {/* Submit Controller Elements */}
        <div className="flex justify-start pt-4">
          <button 
            type="submit"
            className="group flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-blue-500/20"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Listing...</span>
              </>
            ) : (
              <>
                <img src={assets.tick_icon} alt="Success Verification" className="w-4 h-4 object-contain brightness-200" />
                <span>List Your Car</span>
              </>
            )}
          </button>
        </div>

      </motion.form>
    </div>
  )
}

export default AddCar;

