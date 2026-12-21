import express from "express";
import connectDB from "./config/db.js";
import studentRoutes from "./Routes/studentroutes.js";

import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());

app.use("/students", studentRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch((error) => {
    console.log("Server Error:", error.message);
});
