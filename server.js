import express from "express";
import mongoose from "mongoose";
import productRoutes from "./Routers/ProductRoutes.js";
import NotificationRoutes from './Routers/NotificationRoutes.js'
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from './Routers/authRoutes.js'
import cartRoutes from "./Routers/cartRoutes.js";
import orderRoutes from "./Routers/orderRoutes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Routes
app.use("/api/products", productRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/Notification", NotificationRoutes);
 app.use("/api/auth", authRoutes);

app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes)

 
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas connected");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log("MongoDB connection error:", err));
