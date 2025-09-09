import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(express.json()); // parse JSON
app.use(cors()); // enable CORS
app.use(morgan("dev")); // logging

// Example route
app.get("/", (req, res) => {
  res.send("Express server is running! yaaaaaaaaaaaaaaa");
});

// Import routes

// Server listening
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
