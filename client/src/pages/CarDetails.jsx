// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { assets } from "../assets/assets";
// import Loader from "../components/Loader";
// import { useAppContext } from "../context/AppContext";
// import toast from "react-hot-toast";
// import { motion } from "motion/react";

// const CarDetails = () => {
//   const { id } = useParams();

//   const {
//     cars,
//     axios,
//     pickupDate,
//     setPickupDate,
//     returnDate,
//     setReturnDate,
//   } = useAppContext();

//   const navigate = useNavigate();

//   const [car, setCar] = useState(null);

//   const [reviews, setReviews] = useState([]);
//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState("");

//   const currency = import.meta.env.VITE_CURRENCY;

//   // Booking
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const { data } = await axios.post("/api/bookings/create", {
//         car: id,
//         pickupDate,
//         returnDate,
//       });

//       if (data.success) {
//         toast.success(data.message);
//         navigate("/my-bookings");
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   // Fetch Reviews
//   const fetchReviews = async () => {
//     try {
//       const { data } = await axios.get(`/api/reviews/${id}`);

//       if (data.success) {
//         setReviews(data.reviews);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // Submit Review
//   const submitReview = async () => {
//     try {
//       const { data } = await axios.post("/api/reviews/add", {
//         carId: id,
//         rating,
//         comment,
//       });

//       if (data.success) {
//         toast.success("Review Added");
//         setComment("");
//         setRating(5);
//         fetchReviews();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     setCar(cars.find((car) => car._id === id));
//     fetchReviews();
//   }, [cars, id]);

//   return car ? (
//     <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16">
//       <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
//       >
//         <img
//           src={assets.arrow_icon}
//           alt=""
//           className="rotate-180 opacity-65"
//         />
//         Back to all cars
//       </button>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
//         {/* LEFT SECTION */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="lg:col-span-2"
//         >
//           <motion.img
//             initial={{ scale: 0.98, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 0.5 }}
//             src={car.image}
//             alt=""
//             className="w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md"
//           />

//           <motion.div
//             className="space-y-6"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2, duration: 0.5 }}
//           >
//             {/* TITLE */}
//             <div>
//               <h1 className="text-3xl font-bold">
//                 {car.brand} {car.model}
//               </h1>

//               <p className="text-gray-500 text-lg">
//                 {car.category} • {car.year}
//               </p>

//               <div className="flex items-center gap-2 mt-2">
//                 <span className="text-yellow-500 font-medium">
//                   ⭐ {car.averageRating || 0}
//                 </span>

//                 <span className="text-gray-500">
//                   ({car.totalReviews || 0} Reviews)
//                 </span>
//               </div>
//             </div>

//             <hr className="border-borderColor my-6" />

//             {/* DETAILS */}
//             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//               {[
//                 {
//                   icon: assets.users_icon,
//                   text: `${car.seating_capacity} Seats`,
//                 },
//                 {
//                   icon: assets.fuel_icon,
//                   text: car.fuel_type,
//                 },
//                 {
//                   icon: assets.car_icon,
//                   text: car.transmission,
//                 },
//                 {
//                   icon: assets.location_icon,
//                   text: car.location,
//                 },
//               ].map(({ icon, text }) => (
//                 <motion.div
//                   key={text}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.4 }}
//                   className="flex flex-col items-center bg-light p-4 rounded-lg"
//                 >
//                   <img src={icon} alt="" className="h-5 mb-2" />
//                   {text}
//                 </motion.div>
//               ))}
//             </div>

//             {/* DESCRIPTION */}
//             <div>
//               <h1 className="text-xl font-medium mb-3">Description</h1>
//               <p className="text-gray-500">{car.description}</p>
//             </div>

//             {/* FEATURES */}
//             <div>
//               <h1 className="text-xl font-medium mb-3">Features</h1>

//               <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 {[
//                   "360 Camera",
//                   "Bluetooth",
//                   "GPS",
//                   "Heated Seats",
//                   "Rear View Mirror",
//                 ].map((item) => (
//                   <li
//                     key={item}
//                     className="flex items-center text-gray-500"
//                   >
//                     <img
//                       src={assets.check_icon}
//                       className="h-4 mr-2"
//                       alt=""
//                     />
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* REVIEW FORM */}
//             <div className="mt-10">
//               <h2 className="text-xl font-bold mb-4">
//                 Add Review
//               </h2>

//               <select
//                 value={rating}
//                 onChange={(e) => setRating(Number(e.target.value))}
//                 className="border border-gray-300 rounded p-2"
//               >
//                 <option value="1">1 Star</option>
//                 <option value="2">2 Stars</option>
//                 <option value="3">3 Stars</option>
//                 <option value="4">4 Stars</option>
//                 <option value="5">5 Stars</option>
//               </select>

//               <textarea
//                 rows="4"
//                 value={comment}
//                 onChange={(e) => setComment(e.target.value)}
//                 placeholder="Write your review..."
//                 className="w-full border border-gray-300 rounded p-3 mt-3"
//               />

//               <button
//                 type="button"
//                 onClick={submitReview}
//                 className="bg-primary text-white px-5 py-2 rounded mt-3"
//               >
//                 Submit Review
//               </button>
//             </div>

//             {/* REVIEW LIST */}
//             <div className="mt-10">
//               <h2 className="text-xl font-bold mb-4">
//                 Customer Reviews
//               </h2>

//               {reviews.length === 0 ? (
//                 <p className="text-gray-500">
//                   No reviews yet.
//                 </p>
//               ) : (
//                 reviews.map((review) => (
//                   <div
//                     key={review._id}
//                     className="border rounded-lg p-4 mb-3"
//                   >
//                     <h3 className="font-semibold">
//                       {review.user?.name}
//                     </h3>

//                     <p className="text-yellow-500">
//                       ⭐ {review.rating}
//                     </p>

//                     <p className="text-gray-600 mt-1">
//                       {review.comment}
//                     </p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* BOOKING FORM */}
//         <motion.form
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           onSubmit={handleSubmit}
//           className="shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500"
//         >
//           <p className="flex items-center justify-between text-2xl text-gray-800 font-semibold">
//             {currency}
//             {car.pricePerDay}
//             <span className="text-base text-gray-400 font-normal">
//               per day
//             </span>
//           </p>

//           <hr className="border-borderColor my-6" />

//           <div className="flex flex-col gap-2">
//             <label htmlFor="pickup-date">Pickup Date</label>

//             <input
//               value={pickupDate}
//               onChange={(e) => setPickupDate(e.target.value)}
//               type="date"
//               className="border border-borderColor px-3 py-2 rounded-lg"
//               required
//               id="pickup-date"
//               min={new Date().toISOString().split("T")[0]}
//             />
//           </div>

//           <div className="flex flex-col gap-2">
//             <label htmlFor="return-date">Return Date</label>

//             <input
//               value={returnDate}
//               onChange={(e) => setReturnDate(e.target.value)}
//               type="date"
//               className="border border-borderColor px-3 py-2 rounded-lg"
//               required
//               id="return-date"
//             />
//           </div>

//           <button className="w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer">
//             Book Now
//           </button>

//           <p className="text-center text-sm">
//             No credit card required to reserve
//           </p>
//         </motion.form>
//       </div>
//     </div>
//   ) : (
//     <Loader />
//   );
// };

// export default CarDetails;


import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import Loader from "../components/Loader";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "motion/react";

const CarDetails = () => {
  const { id } = useParams();

  const {
    cars,
    axios,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
  } = useAppContext();

  const navigate = useNavigate();

  const [car, setCar] = useState(null);

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const currency = import.meta.env.VITE_CURRENCY;

  // Booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post("/api/bookings/create", {
        car: id,
        pickupDate,
        returnDate,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/my-bookings");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Fetch Reviews
  const fetchReviews = async () => {
    try {
      const { data } = await axios.get(`/api/reviews/${id}`);

      if (data.success) {
        setReviews(data.reviews);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Submit Review
  const submitReview = async () => {
    try {
      const { data } = await axios.post("/api/reviews/add", {
        carId: id,
        rating,
        comment,
      });

      if (data.success) {
        toast.success("Review Added");
        setComment("");
        setRating(5);
        fetchReviews();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    setCar(cars.find((car) => car._id === id));
    fetchReviews();
  }, [cars, id]);

  return car ? (
    <div className="min-h-screen bg-[#0F172A] text-white px-6 md:px-16 lg:px-24 xl:px-32 pt-28 pb-20">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
      >
        <img
          src={assets.arrow_icon}
          alt=""
          className="rotate-180 opacity-65"
        />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <motion.img
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
            src={car.image}
            alt=""
            className="w-full h-[320px] md:h-[500px] object-cover rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-all duration-500"
          />

          {/* LUXURY GALLERY */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            {[1, 2, 3].map((item) => (
              <motion.img
                key={item}
                whileHover={{ scale: 1.05 }}
                src={car.image}
                alt=""
                className="h-28 w-full object-cover rounded-2xl cursor-pointer"
              />
            ))}
          </div>

          <motion.div
            className="space-y-6 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {/* TITLE */}
            <div>
              <h1 className="text-3xl font-bold">
                {car.brand} {car.model}
              </h1>

              <p className="text-gray-500 text-lg">
                {car.category} • {car.year}
              </p>

              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-500 font-medium">
                  ⭐ {car.averageRating || 0}
                </span>

                <span className="text-gray-500">
                  ({car.totalReviews || 0} Reviews)
                </span>
              </div>
            </div>

            <hr className="border-white/10 my-6" />

            {/* DETAILS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  icon: assets.users_icon,
                  text: `${car.seating_capacity} Seats`,
                },
                {
                  icon: assets.fuel_icon,
                  text: car.fuel_type,
                },
                {
                  icon: assets.car_icon,
                  text: car.transmission,
                },
                {
                  icon: assets.location_icon,
                  text: car.location,
                },
              ].map(({ icon, text }) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-slate-300"
                >
                  <img src={icon} alt="" className="h-5 mb-2" />
                  {text}
                </motion.div>
              ))}
            </div>

            {/* DESCRIPTION */}
            <div>
              <h1 className="text-xl font-medium mb-3">Description</h1>
              <p className="text-slate-400 leading-relaxed">{car.description}</p>
            </div>

            {/* FEATURES */}
            <div>
              <h1 className="text-xl font-medium mb-3">Features</h1>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "360 Camera",
                  "Bluetooth",
                  "GPS",
                  "Heated Seats",
                  "Rear View Mirror",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center text-slate-300"
                  >
                    <img
                      src={assets.check_icon}
                      className="h-4 mr-2"
                      alt=""
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* REVIEW FORM CARD */}
            <div className="mt-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6">
              <h2 className="text-xl font-bold mb-4">
                Add Review
              </h2>

              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="border border-white/10 bg-white/5 rounded p-2 text-white outline-none"
              >
                <option value="1" className="bg-[#0F172A]">1 Star</option>
                <option value="2" className="bg-[#0F172A]">2 Stars</option>
                <option value="3" className="bg-[#0F172A]">3 Stars</option>
                <option value="4" className="bg-[#0F172A]">4 Stars</option>
                <option value="5" className="bg-[#0F172A]">5 Stars</option>
              </select>

              <textarea
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 mt-3 text-white outline-none placeholder-gray-500"
              />

              <button
                type="button"
                onClick={submitReview}
                className="bg-blue-600 hover:bg-blue-500 transition-all duration-300 py-2 px-5 font-medium text-white rounded-xl mt-3 shadow-md shadow-blue-500/10"
              >
                Submit Review
              </button>
            </div>

            {/* REVIEW LIST */}
            <div className="mt-10">
              <h2 className="text-xl font-bold mb-4">
                Customer Reviews
              </h2>

              {reviews.length === 0 ? (
                <p className="text-gray-500">
                  No reviews yet.
                </p>
              ) : (
                reviews.map((review) => (
                  <div
                    key={review._id}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4 backdrop-blur-xl"
                  >
                    <h3 className="font-semibold text-white">
                      {review.user?.name}
                    </h3>

                    <p className="text-yellow-500">
                      ⭐ {review.rating}
                    </p>

                    <p className="text-slate-300 mt-1">
                      {review.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* PREMIUM BOOKING CARD */}
        <div className="lg:col-span-1">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            onSubmit={handleSubmit}
            className="h-max sticky top-24 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 p-8 space-y-6 text-slate-300 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center justify-between text-4xl font-bold text-white">
              <p>
                {currency}
                {car.pricePerDay}
              </p>
              <span className="text-base text-gray-400 font-normal">
                per day
              </span>
            </div>

            {/* AVAILABILITY BADGE */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm border border-green-500/20">
                Available Now
              </span>
            </div>

            <hr className="border-white/10 my-6" />

            <div className="flex flex-col gap-2">
              <label htmlFor="pickup-date">Pickup Date</label>
              <input
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                type="date"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none text-white [color-scheme:dark]"
                required
                id="pickup-date"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="return-date">Return Date</label>
              <input
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                type="date"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none text-white [color-scheme:dark]"
                required
                id="return-date"
              />
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-500 transition-all duration-300 hover:scale-[1.02] py-4 font-semibold text-white rounded-2xl cursor-pointer shadow-lg shadow-blue-500/20">
              Book Now
            </button>

            <p className="text-center text-sm text-slate-400">
              No credit card required to reserve
            </p>
          </motion.form>
        </div>
      </div>
    </div>
  ) : (
    <Loader />
  );
};

export default CarDetails;