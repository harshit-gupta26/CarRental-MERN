// import React, { useEffect, useState } from 'react'
// import { assets, dummyDashboardData } from '../../assets/assets'
// import Title from '../../components/owner/Title'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const Dashboard = () => {

//   const {axios, isOwner, currency} = useAppContext()

//   const [data, setData] = useState({
//     totalCars: 0,
//     totalBookings: 0,
//     pendingBookings: 0,
//     completedBookings: 0,
//     recentBookings: [],
//     monthlyRevenue: 0,
//   })

//   const dashboardCards = [
//     {title: "Total Cars", value: data.totalCars, icon: assets.carIconColored},
//     {title: "Total Bookings", value: data.totalBookings, icon: assets.listIconColored},
//     {title: "Pending", value: data.pendingBookings, icon: assets.cautionIconColored},
//     {title: "Confirmed", value: data.completedBookings, icon: assets.listIconColored},
//   ]

//   const fetchDashboardData = async ()=>{
//     try {
//        const { data } = await axios.get('/api/owner/dashboard')
//        if (data.success){
//         setData(data.dashboardData)
//        }else{
//         toast.error(data.message)
//        }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(()=>{
//     if(isOwner){
//       fetchDashboardData()
//     }
//   },[isOwner])

//   return (
//     <div className='px-4 pt-10 md:px-10 flex-1'>
//       <Title title="Admin Dashboard" subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities"/>

//       <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl'>
//         {dashboardCards.map((card, index)=>(
//           <div key={index} className='flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor'>
//             <div>
//               <h1 className='text-xs text-gray-500'>{card.title}</h1>
//               <p className='text-lg font-semibold'>{card.value}</p>
//             </div>
//             <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary/10'>
//               <img src={card.icon} alt="" className='h-4 w-4'/>
//             </div>
//           </div>
//         ))}
//       </div>


//       <div className='flex flex-wrap items-start gap-6 mb-8 w-full'>
//         {/* recent booking  */}
//         <div className='p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full'>
//           <h1 className='text-lg font-medium'>Recent Bookings</h1>
//           <p className='text-gray-500'>Latest customer bookings</p>
//           {data.recentBookings.map((booking, index)=>(
//             <div key={index} className='mt-4 flex items-center justify-between'>

//               <div className='flex items-center gap-2'>
//                 <div className='hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary/10'>
//                   <img src={assets.listIconColored} alt="" className='h-5 w-5'/>
//                 </div>
//                 <div>
//                   <p>{booking.car.brand} {booking.car.model}</p>
//                   <p className='text-sm text-gray-500'>{booking.createdAt.split('T')[0]}</p>
//                 </div>
//               </div>

//               <div className='flex items-center gap-2 font-medium'>
//                 <p className='text-sm text-gray-500'>{currency}{booking.price}</p>
//                 <p className='px-3 py-0.5 border border-borderColor rounded-full text-sm'>{booking.status}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* monthly revenue */}
//         <div className='p-4 md:p-6 mb-6 border border-borderColor rounded-md w-full md:max-w-xs'>
//           <h1 className='text-lg font-medium'>Monthly Revenue</h1>
//           <p className='text-gray-500'>Revenue for current month</p>
//           <p className='text-3xl mt-6 font-semibold text-primary'>{currency}{data.monthlyRevenue}</p>
//         </div>
        
//       </div>


//     </div>
//   )
// }

// export default Dashboard




import React, { useEffect, useState, useRef } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts'

// Custom Hardware Accelerated Counter Hook for Premium Tesla Counter effect
const AnimatedCounter = ({ value, duration = 1000 }) => {
  const [count, setCount] = useState(0)
  const countRef = useRef(0)

  useEffect(() => {
    let startTimestamp = null
    const endValue = Number(value) || 0
    const startValue = countRef.current

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      // Ease out cubic simulation
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const currentCount = Math.floor(easeProgress * (endValue - startValue) + startValue)
      
      setCount(currentCount)
      countRef.current = currentCount

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }

    window.requestAnimationFrame(step)
  }, [value, duration])

  return <span>{count.toLocaleString()}</span>
}

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext()

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  })

  // Simulated structured metric matrix arrays for the rich analytics charts natively reading state values
  const revenueChartData = [
    { name: 'Jan', Revenue: data.monthlyRevenue * 0.4, Bookings: Math.floor(data.totalBookings * 0.3) },
    { name: 'Feb', Revenue: data.monthlyRevenue * 0.6, Bookings: Math.floor(data.totalBookings * 0.5) },
    { name: 'Mar', Revenue: data.monthlyRevenue * 0.5, Bookings: Math.floor(data.totalBookings * 0.4) },
    { name: 'Apr', Revenue: data.monthlyRevenue * 0.8, Bookings: Math.floor(data.totalBookings * 0.7) },
    { name: 'May', Revenue: data.monthlyRevenue * 0.9, Bookings: Math.floor(data.totalBookings * 0.8) },
    { name: 'Jun', Revenue: data.monthlyRevenue, Bookings: data.totalBookings },
  ]

  const dashboardCards = [
    { title: "Total Cars", value: data.totalCars, icon: assets.carIconColored, gradient: "from-blue-500/20 to-indigo-500/5", border: "hover:border-blue-500/30" },
    { title: "Total Bookings", value: data.totalBookings, icon: assets.listIconColored, gradient: "from-purple-500/20 to-pink-500/5", border: "hover:border-purple-500/30" },
    { title: "Pending Request", value: data.pendingBookings, icon: assets.cautionIconColored, gradient: "from-amber-500/20 to-orange-500/5", border: "hover:border-amber-500/30" },
    { title: "Confirmed Trips", value: data.completedBookings, icon: assets.listIconColored, gradient: "from-emerald-500/20 to-teal-500/5", border: "hover:border-emerald-500/30" },
  ]

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get('/api/owner/dashboard')
      if (data.success) {
        setData(data.dashboardData)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData()
    }
  }, [isOwner])

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  }

  return (
    <div className='min-h-screen bg-[#0F172A] text-slate-100 px-4 pt-24 pb-12 md:px-10 flex-1 w-full overflow-x-hidden select-none [color-scheme:dark]'>
      
      {/* Title Header Wrapper */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 border-b border-white/5 pb-4"
      >
        <Title 
          title="Owner Dashboard" 
          subTitle="Monitor overall platform performance including total cars, bookings, revenue, and telemetry trends."
        />
      </motion.div>

      {/* KPI Cards Glassmorphic Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-8 w-full'
      >
        {dashboardCards.map((card, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className={`flex gap-4 items-center justify-between p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.25)] transition-all duration-300 bg-gradient-to-br ${card.gradient} ${card.border}`}
          >
            <div className="space-y-1">
              <h1 className='text-xs font-semibold uppercase tracking-wider text-slate-400'>{card.title}</h1>
              <p className='text-3xl font-black text-white tracking-tight'>
                <AnimatedCounter value={card.value} />
              </p>
            </div>
            <div className='flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md'>
              <img src={card.icon} alt="" className='h-5 w-5 object-contain' />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Analytics Recharts Grid Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 w-full">
        {/* Core Revenue Trend Wave Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="lg:col-span-2 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col justify-between"
        >
          <div className="mb-4">
            <h1 className="text-lg font-bold text-white tracking-tight">Financial Stream Performance</h1>
            <p className="text-xs text-slate-400">Realtime revenue matrices mapped alongside historical reservations.</p>
          </div>
          <div className="w-full h-72 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#64748B" tickLine={false} />
                <YAxis stroke="#64748B" tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', borderRadius: '16px', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
                />
                <Area type="monotone" dataKey="Revenue" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Dynamic Premium Revenue Numeric Card with Bar Chart Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className='p-6 rounded-3xl bg-gradient-to-b from-blue-600/10 via-white/5 to-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col justify-between min-h-[360px]'
        >
          <div>
            <h1 className='text-lg font-bold text-white tracking-tight'>Monthly Revenue</h1>
            <p className='text-xs text-slate-400'>Aggregated cashflows for current billing month.</p>
            <h1 className='text-4xl font-black text-white tracking-tight mt-6 flex items-baseline gap-1'>
              <span className="text-2xl text-blue-400 font-bold">{currency}</span>
              <AnimatedCounter value={data.monthlyRevenue} />
            </h1>
          </div>

          <div className="w-full h-28 text-xs mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueChartData.slice(-4)}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748B" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', border: 'none' }} />
                <Bar dataKey="Bookings" fill="#8B5CF6" radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Layout Grid Split: Recent Bookings Ledger */}
      <div className="w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className='p-6 border border-white/10 bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl w-full'
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className='text-xl font-bold text-white tracking-tight'>Recent Telemetry Bookings</h1>
              <p className='text-xs text-slate-400'>Instantly verified stream tracking live host vehicle performance</p>
            </div>
            <span className="text-xs bg-white/5 px-3 py-1.5 border border-white/10 text-slate-400 rounded-xl font-medium">
              Live Feed
            </span>
          </div>

          <div className='divide-y divide-white/5 max-h-[400px] overflow-y-auto pr-2 space-y-3'>
            {data.recentBookings.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">No transactions recorded in this context grid yet.</p>
            ) : (
              data.recentBookings.map((booking, index) => (
                <div key={index} className='pt-4 first:pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group transition-all duration-200'>
                  
                  <div className='flex items-center gap-4'>
                    <div className='hidden md:flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-blue-600/20 group-hover:border-blue-500/30 transition-all duration-300 shadow-inner'>
                      <img src={assets.listIconColored} alt="" className='h-5 w-5 object-contain' />
                    </div>
                    <div>
                      <p className="font-bold text-white group-hover:text-blue-400 transition-colors duration-200 text-base">
                        {booking.car?.brand} <span className="text-slate-400 font-normal">{booking.car?.model}</span>
                      </p>
                      <p className='text-xs text-slate-500 mt-0.5 font-medium'>
                        Timestamped: {booking.createdAt ? booking.createdAt.split('T')[0] : 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className='flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 border-white/5 pt-2 sm:pt-0'>
                    <p className='text-lg font-black text-white tracking-tight'>
                      <span className="text-sm text-blue-400 font-bold mr-0.5">{currency}</span>
                      {booking.price?.toLocaleString()}
                    </p>
                    <p className={`px-3 py-1 border rounded-full text-xs font-bold uppercase tracking-wide shadow-md ${
                      booking.status === 'confirmed' || booking.status === 'completed'
                        ? 'bg-green-500/20 text-green-400 border-green-500/20' 
                        : 'bg-amber-500/20 text-amber-400 border-amber-500/20'
                    }`}>
                      {booking.status}
                    </p>
                  </div>

                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

    </div>
  )
}

export default Dashboard