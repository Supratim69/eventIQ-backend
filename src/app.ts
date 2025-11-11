import express from "express";
import cors from "cors";
import { config } from "dotenv";
import { errorHandler } from "./middleware/errorHandler";

config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ ok: true });
});

// Placeholder routers
app.use("/auth", express.Router());
app.use("/proposal", express.Router());

// Error handler must be last
app.use(errorHandler);

export default app;
