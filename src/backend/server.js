// Load environment variables FIRST
const dotenv = require('dotenv');
const result = dotenv.config({ path: './src/backend/config/config.env' });
console.log("MONGO_URI:", process.env.MONGO_URI);

const app = require('./app');
const connectDatabase = require('./config/database');
const cloudinary = require('cloudinary');
const PORT = process.env.PORT || 4001;

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
});

// Connect to MongoDB
connectDatabase();

console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

// Cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error(`Error: ${err.message}`);
    console.error('Shutting down due to unhandled promise rejection');
    server.close(() => process.exit(1));
});
