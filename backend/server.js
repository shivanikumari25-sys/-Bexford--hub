const dotenv = require("dotenv");
dotenv.config();
const app = require("./app");
const connectDB = require("./config/db");
const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    // Check required environment variables
    const missing = ["MONGO_URI", "JWT_SECRET"].filter(
      (key) => !process.env[key]
    );
    if (missing.length > 0) {
      throw new Error(
        `Missing environment variables: ${missing.join(", ")}`
      );
    }
    await connectDB();
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`API URL: http://localhost:${PORT}`);
    });
    server.on("error", (error) => {
      console.error("Server error:", error.message);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
