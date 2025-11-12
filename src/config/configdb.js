import mongoose from 'mongoose';

let connectDB = async () => {
  try {
    // MongoDB connection string - có thể lấy từ .env hoặc dùng mặc định
    // Sử dụng 127.0.0.1 thay vì localhost để tránh vấn đề DNS
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/node_fulltask';
    
    await mongoose.connect(mongoURI);
    console.log('MongoDB connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error);
  }
};

module.exports = connectDB;
