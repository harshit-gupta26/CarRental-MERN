// import React from 'react'
// import { useAppContext } from '../context/AppContext';
// import toast from 'react-hot-toast';

// const Login = () => {

//     const {setShowLogin, axios, setToken, navigate} = useAppContext()

//     const [state, setState] = React.useState("login");
//     const [name, setName] = React.useState("");
//     const [email, setEmail] = React.useState("");
//     const [password, setPassword] = React.useState("");

//     const onSubmitHandler = async (event)=>{
//         try {
//             event.preventDefault();
//             const {data} = await axios.post(`/api/user/${state}`, {name, email, password})

//             if (data.success) {
//                 navigate('/')
//                 setToken(data.token)
//                 localStorage.setItem('token', data.token)
//                 setShowLogin(false)
//             }else{
//                 toast.error(data.message)
//             }

//         } catch (error) {
//             toast.error(error.message)
//         }
        
//     }

//   return (
//     <div onClick={()=> setShowLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-600 bg-black/50'>

//       <form onSubmit={onSubmitHandler} onClick={(e)=>e.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white">
//             <p className="text-2xl font-medium m-auto">
//                 <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
//             </p>
//             {state === "register" && (
//                 <div className="w-full">
//                     <p>Name</p>
//                     <input onChange={(e) => setName(e.target.value)} value={name} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="text" required />
//                 </div>
//             )}
//             <div className="w-full ">
//                 <p>Email</p>
//                 <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="email" required />
//             </div>
//             <div className="w-full ">
//                 <p>Password</p>
//                 <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="password" required />
//             </div>
//             {state === "register" ? (
//                 <p>
//                     Already have account? <span onClick={() => setState("login")} className="text-primary cursor-pointer">click here</span>
//                 </p>
//             ) : (
//                 <p>
//                     Create an account? <span onClick={() => setState("register")} className="text-primary cursor-pointer">click here</span>
//                 </p>
//             )}
//             <button className="bg-primary hover:bg-blue-800 transition-all text-white w-full py-2 rounded-md cursor-pointer">
//                 {state === "register" ? "Create Account" : "Login"}
//             </button>
//         </form>
//     </div>
//   )
// }

// export default Login





import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

const Login = () => {
  const { setShowLogin, axios, setToken, navigate } = useAppContext();

  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();
      const { data } = await axios.post(`/api/user/${state}`, { name, email, password });

      if (data.success) {
        navigate('/');
        setToken(data.token);
        localStorage.setItem('token', data.token);
        setShowLogin(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div 
      onClick={() => setShowLogin(false)} 
      className='fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-md overflow-hidden select-none'
    >
      {/* Container holding layout split */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()} 
        className="relative flex w-full max-w-[400px] lg:max-w-[900px] h-full lg:h-[600px] mx-4 rounded-3xl overflow-hidden border border-white/10 bg-[#0F172A] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.7)]"
      >
        
        {/* LEFT SIDE: Full Height Luxury Imagery Showcase (Desktop Only) */}
        <div className="hidden lg:block lg:w-1/2 relative h-full bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0F172A] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop" 
            alt="Luxury Car Display" 
            className="w-full h-full object-cover opacity-75 object-center saturate-[0.85] contrast-105"
          />
          
          {/* Branded Text Context Overlay */}
          <div className="absolute bottom-12 left-10 right-10 z-20 space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl font-black tracking-tight text-white font-sans"
            >
              Drive Beyond Expectations
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-sm text-slate-300 font-medium tracking-wide"
            >
              Experience unmatched velocity, safety, and ultimate comfort with our next generation fleet ecosystem.
            </motion.p>
          </div>
          
          {/* Close Handle Crosshairs absolute header element */}
          <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">Premium Portal</span>
          </div>
        </div>

        {/* RIGHT SIDE: Smooth UI / Authentication Form Wrapper */}
        <div className="w-full lg:w-1/2 h-full flex flex-col justify-center p-8 sm:p-12 bg-gradient-to-br from-white/[0.03] to-transparent relative">
          
          {/* Subtle Absolute Modal Close trigger component inside form context */}
          <button 
            onClick={() => setShowLogin(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="w-full max-w-sm mx-auto space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-1">
                {state === "login" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                {state === "login" ? "Access your high-performance hyper fleet." : "Initiate premium access and begin your journey."}
              </p>
            </div>

            {/* Main Authentic Form Element */}
            <form onSubmit={onSubmitHandler} className="space-y-4">
              <AnimatePresence mode="wait">
                {state === "register" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1.5"
                  >
                    <label className="text-xs font-semibold tracking-wide text-slate-300 uppercase">Full Name</label>
                    <input 
                      onChange={(e) => setName(e.target.value)} 
                      value={name} 
                      placeholder="John Doe" 
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none placeholder-slate-500 text-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" 
                      type="text" 
                      required 
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wide text-slate-300 uppercase">Email Address</label>
                <input 
                  onChange={(e) => setEmail(e.target.value)} 
                  value={email} 
                  placeholder="name@domain.com" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none placeholder-slate-500 text-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" 
                  type="email" 
                  required 
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold tracking-wide text-slate-300 uppercase">Password</label>
                  {state === "login" && (
                    <a href="#forgot" className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors">
                      Forgot?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <input 
                    onChange={(e) => setPassword(e.target.value)} 
                    value={password} 
                    placeholder="••••••••" 
                    className="w-full pl-4 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none placeholder-slate-500 text-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20" 
                    type={showPassword ? "text" : "password"} 
                    required 
                  />
                  {/* Custom SVG Password Visibility Toggle Action */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Extra Utilities Layer: Remember Me Indicator */}
              <div className="flex items-center space-x-2 pt-1">
                <input 
                  type="checkbox" 
                  id="remember" 
                  className="w-4 h-4 rounded border-white/10 bg-white/5 text-blue-600 focus:ring-0 focus:ring-offset-0 accent-blue-600 rounded-md cursor-pointer [color-scheme:dark]" 
                />
                <label htmlFor="remember" className="text-xs font-medium text-slate-400 cursor-pointer">
                  Remember this device
                </label>
              </div>

              {/* Action Operations Controller Switch */}
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/10 hover:scale-[1.01] cursor-pointer mt-2 text-sm">
                {state === "register" ? "Create Luxury Account" : "Sign In to Drive"}
              </button>
            </form>

            {/* Social Authentication Layer Mock (Stripe Clean Aesthetic) */}
            <div className="space-y-4 pt-2">
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase font-bold tracking-widest">Or continue with</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all cursor-pointer">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </button>
                <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all cursor-pointer">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  GitHub
                </button>
              </div>
            </div>

            {/* Toggle State Footers */}
            <div className="pt-2 text-center">
              {state === "register" ? (
                <p className="text-xs text-slate-400">
                  Already have a luxury account?{" "}
                  <span onClick={() => setState("login")} className="text-blue-400 font-semibold hover:text-blue-300 transition-colors cursor-pointer">
                    Sign In here
                  </span>
                </p>
              ) : (
                <p className="text-xs text-slate-400">
                  New to the premier experience?{" "}
                  <span onClick={() => setState("register")} className="text-blue-400 font-semibold hover:text-blue-300 transition-colors cursor-pointer">
                    Create an account
                  </span>
                </p>
              )}
            </div>

          </div>

        </div>
      </motion.div>
    </div>
  )
}

export default Login;