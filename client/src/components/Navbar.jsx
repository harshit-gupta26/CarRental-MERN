// import React, { useState } from 'react'
// import { assets, menuLinks } from '../assets/assets'
// import {Link, useLocation, useNavigate} from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'

// const Navbar = () => {

//     const {setShowLogin, user, logout, isOwner, axios, setIsOwner} = useAppContext()

//     const location = useLocation()
//     const [open, setOpen] = useState(false)
//     const navigate = useNavigate()

//     const changeRole = async ()=>{
//         try {
//             const { data } = await axios.post('/api/owner/change-role')
//             if (data.success) {
//                 setIsOwner(true)
//                 toast.success(data.message)
//             }else{
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//   return (
//     <motion.div 
//     initial={{y: -20, opacity: 0}}
//     animate={{y: 0, opacity: 1}}
//     transition={{duration: 0.5}}
//     className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${location.pathname === "/" && "bg-light"}`}>

//         <Link to='/'>
//             <motion.img whileHover={{scale: 1.05}} src={assets.logo} alt="logo" className="h-8"/>
//         </Link>

//         <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${location.pathname === "/" ? "bg-light" : "bg-white"} ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>
//             {menuLinks.map((link, index)=> (
//                 <Link key={index} to={link.path}>
//                     {link.name}
//                 </Link>
//             ))}

//             <div className='hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
//                 <input type="text" className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" placeholder="Search cars"/>
//                 <img src={assets.search_icon} alt="search" />
//             </div>

//             <div className='flex max-sm:flex-col items-start sm:items-center gap-6'>

//                 <button onClick={()=> isOwner ? navigate('/owner') : changeRole()} className="cursor-pointer">{isOwner ? 'Dashboard' : 'List cars'}</button>

//                 <button onClick={()=> {user ? logout() : setShowLogin(true)}} className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg">{user ? 'Logout' : 'Login'}</button>
//             </div>
//         </div>

//         <button className='sm:hidden cursor-pointer' aria-label="Menu" onClick={()=> setOpen(!open)}>
//             <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
//         </button>
      
//     </motion.div>
//   )
// }

// export default Navbar




import React, { useEffect, useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "motion/react";

const Navbar = () => {
  const {
    setShowLogin,
    user,
    logout,
    isOwner,
    axios,
    setIsOwner,
  } = useAppContext();

  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeRole = async () => {
    try {
      const { data } = await axios.post("/api/owner/change-role");

      if (data.success) {
        setIsOwner(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0F19]/80 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="h-20 flex items-center justify-between">
            {/* Logo Section */}
            <Link to="/">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 group"
              >
                <img
                  src={assets.logo}
                  alt="logo"
                  className="h-8 object-contain brightness-110"
                />
                {/* Logo Name text is made lighter and soft here */}
                <span className="text-lg font-semibold tracking-wide text-slate-200 group-hover:text-white transition-colors duration-300">
                  CarRent
                </span>
              </motion.div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {menuLinks.map((link, index) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={index}
                    to={link.path}
                    className={`group relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                      isActive ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 -bottom-1.5 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Right Section */}
            <div className="hidden md:flex items-center gap-6">
              {/* Premium Search Bar */}
              <div className="flex items-center gap-2 bg-white/[0.03] border border-white/10 rounded-full px-4 py-2 focus-within:border-blue-500/50 focus-within:bg-white/[0.06] transition-all duration-300 group">
                <input
                  type="text"
                  placeholder="Search cars..."
                  className="bg-transparent outline-none text-xs text-white placeholder:text-slate-500 w-36 focus:w-44 transition-all duration-300"
                />
                <img
                  src={assets.search_icon}
                  alt="search"
                  className="w-3.5 opacity-50 group-focus-within:opacity-100 transition-opacity"
                />
              </div>

              {/* Dashboard / List Car */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => (isOwner ? navigate("/owner") : changeRole())}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300"
              >
                {isOwner ? "Dashboard" : "List Car"}
              </motion.button>

              {/* Enhanced Login/Logout Button */}
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  user ? logout() : setShowLogin(true);
                }}
                className="
                  px-5
                  py-2
                  text-sm
                  rounded-xl
                  bg-gradient-to-r from-blue-600 to-indigo-600
                  hover:from-blue-500 hover:to-indigo-500
                  text-white
                  font-medium
                  transition-all
                  shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20
                "
              >
                {user ? "Logout" : "Login"}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
            >
              <motion.img
                key={open ? "close" : "menu"}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                src={open ? assets.close_icon : assets.menu_icon}
                alt="menu"
                className="w-5 h-5 invert opacity-80"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Side Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="
                fixed
                top-0
                right-0
                h-screen
                w-[280px]
                bg-[#0B0F19]/95
                backdrop-blur-xl
                border-l
                border-white/5
                z-50
                p-6
                flex
                flex-col
              "
            >
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => setOpen(false)}
                  className="p-2 text-slate-400 hover:text-white"
                >
                  <img
                    src={assets.close_icon}
                    alt="close"
                    className="w-4 h-4 invert opacity-80"
                  />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-5 flex-1">
                {menuLinks.map((link, index) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setOpen(false)}
                        className={`text-base font-medium block transition-colors ${
                          isActive ? "text-blue-400" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile Bottom Action Section */}
              <div className="border-t border-white/5 pt-6 space-y-4">
                <button
                  onClick={() => {
                    setOpen(false);
                    isOwner ? navigate("/owner") : changeRole();
                  }}
                  className="w-full text-left text-sm font-medium text-slate-400 hover:text-white transition-colors"
                >
                  {isOwner ? "Dashboard" : "List Car"}
                </button>

                <button
                  onClick={() => {
                    user ? logout() : setShowLogin(true);
                    setOpen(false);
                  }}
                  className="
                    w-full
                    bg-gradient-to-r from-blue-600 to-indigo-600
                    hover:from-blue-500 hover:to-indigo-500
                    text-white
                    py-2.5
                    rounded-xl
                    text-sm
                    font-medium
                    transition-all
                    shadow-lg shadow-blue-500/10
                  "
                >
                  {user ? "Logout" : "Login"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;