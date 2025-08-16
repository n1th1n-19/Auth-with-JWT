import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import authRoute from "./routes/auth.js";
dotenv.config();
const app = express();
const healthCheck = {
    status: 200,
    message: "OK"
};
app.use(cors());
app.use(express.json());
// Health check
app.get("/api/health", (_req, res) => {
    res.json(healthCheck);
});
// Auth endpoints
app.use("/api/auth", authRoute);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map