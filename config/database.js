import mongoose from "mongoose";
// import dotenv from "./.env";

const connectWithDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.DATABASE_URL);
    console.log(`mongodb connected : ${conn.connection.host}`);
  } catch (error) {
    console.error(`error ${error.message}`);
    process.exit(1);
  }
};

export default connectWithDb;
