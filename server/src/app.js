import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import healthRoutes from "./routes/healthRoutes.js";

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// API ROUTES
app.use("/api/health", healthRoutes);

// DEFAULT ROUTE
app.get("/", (req, res) => {
    res.json({
    message: "Welcome to Traveloka Clone API"
    });
});

export default app;