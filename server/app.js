import express from "express";
import cors from "cors";
import contactRoutes from "./routes/contactRoutes.js";
import { rateLimit } from "express-rate-limit";

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many messages. Please try again later."
    }
});
const app = express();
app.use(cors(
    {
        origin: "http://localhost:5173"
    }
));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Portfolio backend is running!");
});
app.use("/api/contact", contactLimiter, contactRoutes);

export default app;