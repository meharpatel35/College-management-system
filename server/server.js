const app = require('./app');
const connectDB = require('./config/db');
const seedData = require('./utils/seedData');

const PORT = process.env.PORT || 5000;

// Start Server and Database
const startServer = async () => {
  try {
    // 1. Connect MongoDB
    await connectDB();

    // 2. Automatically Seed Data if Database is Empty
    await seedData();

    // 3. Listen on Port
    app.listen(PORT, () => {
      console.log(`🚀 Chanakya Institute of Technology ERP Backend running on port ${PORT}`);
      console.log(`📡 Health Check URL: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('Fatal Server Boot Error:', error.message);
    process.exit(1);
  }
};

startServer();
