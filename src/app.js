import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js";
import resumeRoutes from "./modules/resumes/resume.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import aiRoutes from "./modules/ai/ai.routes.js";

const app = express();

app.use(cors({
    origin: "*", // later restrict this
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("CareerLogic AI Backend Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/ai", aiRoutes);
app.use(errorMiddleware)


export default app;