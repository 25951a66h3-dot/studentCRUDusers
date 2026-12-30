const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());

const PORT = 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Application failed to start.");
        process.exit(1);
    }
};

startServer();
