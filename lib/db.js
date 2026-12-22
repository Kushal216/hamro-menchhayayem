import mongoose from 'mongoose';

let connectionPromise;

export async function connectMongoDB() {
  if (mongoose.connection.readyState === 1) return mongoose;
  if (!process.env.DB_URL) {
    throw new Error('DB_URL is required to connect to MongoDB.');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.DB_URL).catch((error) => {
      connectionPromise = null;
      console.error('MongoDB connection failed:', error.name);
      throw error;
    });
  }

  return connectionPromise;
}
