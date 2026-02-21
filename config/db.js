import mongoose from "mongoose";

const db = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }
  if (process.env.MONGO_URI.includes("<db_password>")) {
    throw new Error("Replace <db_password> in MONGO_URI with your actual MongoDB password");
  }
  await mongoose.connect(process.env.MONGO_URI, {
    dbName: "Qcheck",
    authSource: "admin",
    serverSelectionTimeoutMS: 10000,
  });
  console.log("database connected");
};

export default db;
