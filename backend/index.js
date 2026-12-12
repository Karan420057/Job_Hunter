import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import path from "path";

dotenv.config({});
const app = express();

const _dirname = path.resolve();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const PORT = process.env.PORT || 3000;


// Same-origin API. The development server proxies /api to Express.
app.get("/api/health", (_, res) =>
    res.json({ service: "job-hunter-api" })
);

app.use("/api/v1/user/register", (req, res, next) => {
    res.on("finish", () =>
        console.info("Registration", req.method, res.statusCode)
    );
    next();
});

app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

app.use("/api", (_, res) => res.status(404).json({
    success: false,
    message: "API route not found."
}));

app.use(express.static(path.join(_dirname, "/frontend/dist")));

app.get('/{*splat}', (_, res) => {
    res.sendFile(
        path.resolve(_dirname, "frontend", "dist", "index.html")
    );
})

app.listen(PORT,()=>{
    connectDB();
    console.log(`Server running at port ${PORT}`);
})