// import React from "react";
// import { assets } from "../assets/assets";
// import { motion } from "motion/react";

// const fadeUp = (delay = 0) => ({
//   initial: { opacity: 0, y: 20 },
//   whileInView: { opacity: 1, y: 0 },
//   transition: { duration: 0.6, delay },
// });

// const Footer = () => {
//   return (
//     <footer className="px-6 md:px-16 lg:px-24 xl:px-32 mt-48 text-sm text-gray-500">
//       <motion.div
//         {...fadeUp(0)}
//         className="flex flex-wrap justify-between items-start gap-10 pb-10 border-b border-borderColor"
//       >
//         <div className="max-w-sm">
//           <motion.img
//             {...fadeUp(0.2)}
//             src={assets.logo}
//             alt="logo"
//             className="h-9 mb-3"
//           />

//           <motion.p {...fadeUp(0.3)} className="leading-relaxed">
//             Premium car rental service with a wide selection of luxury and
//             everyday vehicles for all your driving needs.
//           </motion.p>

//           <motion.div
//             {...fadeUp(0.4)}
//             className="flex items-center gap-4 mt-6"
//           >
//             {[assets.facebook_logo, assets.instagram_logo, assets.twitter_logo, assets.gmail_logo].map(
//               (logo, i) => (
//                 <a key={i} href="#">
//                   <img src={logo} className="w-5 h-5 hover:opacity-70 transition" />
//                 </a>
//               )
//             )}
//           </motion.div>
//         </div>

//         <motion.div
//           {...fadeUp(0.3)}
//           className="flex flex-wrap justify-between w-full md:w-1/2 gap-10"
//         >
//           <div>
//             <h2 className="text-base font-medium text-gray-900 uppercase tracking-wide">
//               Quick Links
//             </h2>
//             <ul className="mt-4 flex flex-col gap-2">
//               {["Home", "Browse Cars", "List Your Car", "About Us"].map(
//                 (item) => (
//                   <li key={item}>
//                     <a className="hover:text-gray-700 transition" href="#">
//                       {item}
//                     </a>
//                   </li>
//                 )
//               )}
//             </ul>
//           </div>

//           <div>
//             <h2 className="text-base font-medium text-gray-900 uppercase tracking-wide">
//               Resources
//             </h2>
//             <ul className="mt-4 flex flex-col gap-2">
//               {["Help Center", "Terms of Service", "Privacy Policy", "Insurance"].map(
//                 (item) => (
//                   <li key={item}>
//                     <a className="hover:text-gray-700 transition" href="#">
//                       {item}
//                     </a>
//                   </li>
//                 )
//               )}
//             </ul>
//           </div>

//           <div>
//             <h2 className="text-base font-medium text-gray-900 uppercase tracking-wide">
//               Contact
//             </h2>
//             <ul className="mt-4 flex flex-col gap-2">
//               <li>1234 Luxury Drive</li>
//               <li>San Francisco, CA 94107</li>
//               <li>+1 234 567890</li>
//               <li>info@example.com</li>
//             </ul>
//           </div>
//         </motion.div>
//       </motion.div>

//       <motion.div
//         {...fadeUp(0.5)}
//         className="flex flex-col md:flex-row gap-3 items-center justify-between py-6 text-gray-600"
//       >
//         <p>© {new Date().getFullYear()} Brand. All rights reserved.</p>

//         <ul className="flex items-center gap-4">
//           {["Privacy", "Terms", "Cookies"].map((item, i) => (
//             <React.Fragment key={item}>
//               <li>
//                 <a className="hover:text-gray-800 transition" href="#">
//                   {item}
//                 </a>
//               </li>
//               {i < 2 && <span>|</span>}
//             </React.Fragment>
//           ))}
//         </ul>
//       </motion.div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="relative bg-[#090D1A] border-t border-slate-800/60 mt-32 overflow-hidden">
      
      {/* Premium Neon Top Glow & Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500 via-purple-500 to-transparent shadow-[0_0_20px_2px_rgba(99,102,241,0.5)]" />
      
      {/* Subtle Background Ambient Orbs */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Company Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={assets.logo}
              alt="logo"
              className="h-9 mb-6 brightness-110 drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]"
            />
            <p className="text-slate-400 leading-relaxed text-sm max-w-sm">
              Premium luxury car rental platform designed
              for seamless journeys, unforgettable drives,
              and exceptional experiences.
            </p>
          </motion.div>

          {/* Company Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 font-bold tracking-wide uppercase text-xs mb-6">
              Company
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              {[
                { name: "Home", to: "/" },
                { name: "Browse Cars", to: "/cars" },
                { name: "About Us", to: "/about" },
                { name: "Contact", to: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className="hover:text-indigo-400 transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="w-0 h-px bg-indigo-400 transition-all duration-300 group-hover:w-2"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Cars Category Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 font-bold tracking-wide uppercase text-xs mb-6">
              Cars
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              {["Luxury Cars", "SUVs", "Electric Vehicles", "Sports Cars"].map((item) => (
                <li 
                  key={item}
                  className="hover:text-indigo-400 transition-colors duration-300 flex items-center gap-1 group cursor-pointer"
                >
                  <span className="w-0 h-px bg-indigo-400 transition-all duration-300 group-hover:w-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 font-bold tracking-wide uppercase text-xs mb-6">
              Support
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              {["Help Center", "Terms & Conditions", "Privacy Policy", "FAQs"].map((item) => (
                <li 
                  key={item}
                  className="hover:text-indigo-400 transition-colors duration-300 flex items-center gap-1 group cursor-pointer"
                >
                  <span className="w-0 h-px bg-indigo-400 transition-all duration-300 group-hover:w-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar Section */}
        <div className="mt-16 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-xs tracking-wide text-center sm:text-left">
            &copy; {new Date().getFullYear()} <span className="text-slate-400 font-medium">Drive Beyond Expectations</span>. All rights reserved.
          </p>

          {/* Enhanced Social Media Buttons */}
          <div className="flex items-center gap-3.5">
            {[
              { 
                img: assets.facebook_logo, 
                path: "https://facebook.com/yourusername", 
                color: "hover:bg-blue-600 hover:shadow-blue-600/40 hover:border-blue-500" 
              },
              { 
                img: assets.instagram_logo, 
                path: "https://instagram.com/yourusername", 
                color: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-red-500 hover:to-purple-600 hover:shadow-pink-500/40 hover:border-pink-500" 
              },
              { 
                img: assets.twitter_logo, 
                path: "https://x.com/yourusername", 
                color: "hover:bg-black hover:shadow-zinc-700/40 hover:border-zinc-800" 
              },
              { 
                img: assets.gmail_logo, 
                path: "mailto:info@example.com", 
                color: "hover:bg-red-600 hover:shadow-red-600/40 hover:border-red-500" 
              }
            ].map((social, index) => (
              <a
                key={index}
                href={social.path}
                target="_blank" 
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg backdrop-blur-sm ${social.color}`}
              >
                <img 
                  src={social.img} 
                  alt="social icon" 
                  className="w-5 h-5 object-contain brightness-90 contrast-125 hover:brightness-100 transition-all" 
                />
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;