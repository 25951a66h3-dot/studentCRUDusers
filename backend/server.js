
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const seedUsers = require("./config/seedUsers");

const app = express();

app.use(cors());
app.use(express.json());

let initializationPromise;

const initializeDatabase = () => {
    if (!initializationPromise) {
        initializationPromise = (async () => {
            console.log("Connecting to MongoDB...");

            await connectDB();

            console.log("MongoDB connected successfully!");

            await seedUsers();

            console.log("Users seeded successfully!");
        })();
    }

    return initializationPromise;
};

// Initialize MongoDB before processing API requests
app.use(async (req, res, next) => {
    try {
        await initializeDatabase();
        next();
    } catch (error) {
        console.error("Database initialization failed:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

app.get("/", (req, res) => {
    res.send("Student CRUD REST API is Running");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));

const PORT = process.env.PORT || 5000;

if (require.main === module) {
    initializeDatabase()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch((error) => {
            console.error("Application startup failed:", error.message);
            process.exit(1);
        });
}

module.exports = app;
