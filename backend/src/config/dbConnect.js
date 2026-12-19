import mongoose from "mongoose";
import { config } from "./config.js";

export const dbConnect = async () => {
  const { connection } = await mongoose.connect(config.uri);
  console.log(`MongoDB connected to ${connection.name} at ${connection.host}`);
  return connection;
};

export default dbConnect;