import { MongoClient } from "mongodb";
// sonanidhyey15
// const uri = 'mongodb://localhost:27017/'
const uri = 'mongodb+srv://sonanidhyey15:sonanidhyey15@cluster0.skh1z92.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const client = new MongoClient(uri);
const dbName = "SecurityGuardManagement";

let db;

export const connectToDB = async () => {
  try {
    await client.connect();
    db = client.db(dbName);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
  }
};

export const getDB = () => db;
