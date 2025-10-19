const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const productRoutes = require("./routes/productRotes");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middlewares/authMiddleware");

dotenv.config();

const app = express();

//Middlewares
app.use(cors());
app.use(express.json());

// Rutas públicas
app.use("/api/auth", authRoutes);

// Rutas protegidas
app.use("/api/products", authMiddleware, productRoutes);

module.exports = app;
