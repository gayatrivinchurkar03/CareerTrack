require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "CareerTrack API is running"
    });
});

// Application routes
app.use("/api/applications", applicationRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});