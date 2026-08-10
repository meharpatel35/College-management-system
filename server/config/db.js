const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chanakya_cit_db';
    
    // Try connecting to primary MongoDB URI
    try {
      mongoose.set('strictQuery', false);
      const conn = await mongoose.connect(connUri, {
        serverSelectionTimeoutMS: 3000
      });
      console.log(`✅ MongoDB Connected to Local/URI: ${conn.connection.host}`);
      return;
    } catch (err) {
      console.warn(`⚠️ Primary MongoDB connection failed (${err.message}). Starting MongoMemoryServer fallback...`);
    }

    // Fallback to MongoMemoryServer so server always runs out-of-the-box
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB Connected to In-Memory Server: ${mongoUri}`);

  } catch (error) {
    console.error(`❌ Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
