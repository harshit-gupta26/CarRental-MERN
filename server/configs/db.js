// import mongoose from "mongoose";

// const connectDB = async () => {
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URI}/car-rental`);
//         console.log("Database Connected");
        
//         // Handle connection events after successful connection
//         mongoose.connection.on('error', (err) => {
//             console.error('MongoDB connection error:', err);
//         });
        
//         mongoose.connection.on('disconnected', () => {
//             console.log('MongoDB disconnected');
//         });
        
//     } catch (error) {
//         console.error("Database connection failed:", error.message);
//         process.exit(1); // Exit process with failure
//     }
// }

// export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      `${process.env.MONGODB_URI}/car-rental`
    );

    console.log("Connected to:", conn.connection.host);
    console.log("Database Name:", conn.connection.name);

    mongoose.connection.on("connected", () => {
      console.log("MongoDB Connected Event");
    });

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB Disconnected Event");
    });

    mongoose.connection.on("error", (err) => {
      console.log("MongoDB Error:", err);
    });

  } catch (error) {
    console.error(error);
  }
};

export default connectDB;