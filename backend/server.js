require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const contactRoutes = require("./routes/contactRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Trust Render's proxy so express-rate-limit reads client IPs correctly
app.set("trust proxy", 1);

// Rate limit contact submissions
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    status: "error",
    message: "Too many contact submissions. Please try again after 15 minutes.",
  },
});

// Allow requests from your live site and local React dev server
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,
      "https://portfolio-3-0-react-1.onrender.com",
      "http://localhost:5173",
    ].filter(Boolean),
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// Allow Express to read JSON request bodies
app.use(express.json({ limit: "10kb" }));

// Test endpoint
app.get("/api", (req, res) => {
  res.json({
    message: "Welcome to my portfolio API",
    status: "success",
  });
});

// Apply rate limiting and mount contact routes (only once)
app.use("/api/contact", contactLimiter, contactRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "API endpoint not found.",
  });
});

// Handle Express errors
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON request body.",
    });
  }

  if (err.type === "entity.too.large") {
    return res.status(413).json({
      status: "error",
      message: "Request body is too large.",
    });
  }

  console.error("API error:", err.message);

  return res.status(500).json({
    status: "error",
    message: "An unexpected server error occurred.",
  });
});

// Connect to MongoDB before starting Express
async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from the backend .env file.");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}

startServer();