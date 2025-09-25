import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import seedRoutes from "./routes/seeds.js";
import enquiryRoutes from "./routes/enquiries.js";
import ordersRoutes from "./routes/orders.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/seeds", seedRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/orders", ordersRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");

    // Start server after DB connects
    const PORT = process.env.PORT || 5000;
    app.get("/api/test", (req, res) => {
  res.json({ message: "API is working" });
});

    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("MongoDB connection error:", err));
