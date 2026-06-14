// import React from 'react';
// import { motion } from 'motion/react';

// const fadeUp = (delay = 0) => ({
//   initial: { opacity: 0, y: 25 },
//   whileInView: { opacity: 1, y: 0 },
//   transition: { duration: 0.6, delay, ease: "easeOut" },
//   viewport: { once: true, amount: 0.3 },
// });

// const Newsletter = () => {
//   return (
//     <motion.div
//       {...fadeUp(0)}
//       className="flex flex-col items-center justify-center text-center max-md:px-4 my-10 mb-40"
//     >
//       <motion.h1
//         {...fadeUp(0.2)}
//         className="md:text-4xl text-2xl font-semibold"
//       >
//         Never Miss a Deal!
//       </motion.h1>

//       <motion.p
//         {...fadeUp(0.3)}
//         className="md:text-lg text-gray-500/70 pb-8 max-w-xl"
//       >
//         Subscribe to get the latest offers, new arrivals, and exclusive discounts
//       </motion.p>

//       <motion.form
//         {...fadeUp(0.4)}
//         className="flex items-center max-w-2xl w-full md:h-13 h-12 shadow-md rounded-md overflow-hidden"
//       >
//         <input
//           className="h-full w-full px-4 outline-none text-gray-700 border border-gray-300 focus:border-primary transition"
//           type="email"
//           placeholder="Enter your email"
//           required
//         />

//         <button
//           type="submit"
//           className="md:px-12 px-8 h-full bg-primary hover:bg-primary-dull transition text-white font-medium"
//         >
//           Subscribe
//         </button>
//       </motion.form>
//     </motion.div>
//   );
// };

// export default Newsletter;




import React from 'react';
import { motion } from 'motion/react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
  viewport: { once: true, amount: 0.3 },
});

const Newsletter = () => {
  return (
    <motion.div
      {...fadeUp(0)}
      className="relative flex flex-col items-center justify-center text-center max-w-4xl mx-auto my-16 mb-40 px-6 py-12 md:py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 border border-gray-100 dark:border-gray-800 shadow-xl rounded-2xl overflow-hidden"
    >
      {/* Decorative Background Glows */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Heading */}
      <motion.h1
        {...fadeUp(0.2)}
        className="md:text-4xl text-3xl font-bold tracking-tight text-gray-900 dark:text-white"
      >
        Never Miss a <span className="text-primary bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">Deal!</span>
      </motion.h1>

      {/* Description */}
      <motion.p
        {...fadeUp(0.3)}
        className="md:text-lg text-gray-500 dark:text-gray-400 mt-3 pb-8 max-w-lg leading-relaxed"
      >
        Subscribe to get the latest offers, new arrivals, and exclusive discounts right in your inbox.
      </motion.p>

      {/* Form */}
      <motion.form
        {...fadeUp(0.4)}
        className="flex flex-col sm:flex-row items-center max-w-xl w-full gap-3 sm:gap-0 bg-white dark:bg-gray-900 p-1.5 sm:shadow-md rounded-xl sm:border border-gray-200 dark:border-gray-800 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all duration-300"
      >
        <input
          className="h-12 w-full px-4 outline-none text-gray-700 dark:text-gray-200 bg-transparent max-sm:border max-sm:border-gray-200 dark:max-sm:border-gray-700 max-sm:rounded-lg max-sm:shadow-sm"
          type="email"
          placeholder="Enter your email address"
          required
        />

       
      <button
  type="submit"
  className="w-full sm:w-auto whitespace-nowrap md:px-10 px-6 h-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 active:scale-[0.98] transition-all duration-300 text-white font-semibold rounded-lg shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/30"
>
  Subscribe
</button>
      </motion.form>
    </motion.div>
  );
};

export default Newsletter;