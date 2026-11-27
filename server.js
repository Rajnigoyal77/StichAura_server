
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fileUpload = require("express-fileupload");

const app = express();

// ROUTERS
const userRouter = require("./routers/UserRouter");
const userRouterCus = require("./routers/UserRouterCus");
const UserRouterTail = require("./routers/UserRouterTail");
const UserRouterReviews = require("./routers/UserRouterReviews");

// DATABASE
const connectDB = require("./config/dbatlas");
connectDB();

// CORS CONFIGURATION
const corsOptions = {
    origin: [
        "https://stich-aura-vite-olive.vercel.app",
        "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
};

app.use(cors(corsOptions));

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: "/tmp/"
    })
);

// ROUTES
app.use("/user", userRouter);
app.use("/customer", userRouterCus);
app.use("/tailor", UserRouterTail);
app.use("/review", UserRouterReviews);

// TEST ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend Running 🚀"
    });
});

// SERVER
const PORT = process.env.PORT || 2007;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

