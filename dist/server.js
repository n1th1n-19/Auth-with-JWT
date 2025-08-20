import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import authRoute from "./routes/routes.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'Good',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
// Auth endpoints
app.use("/api/auth", authRoute);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`listening on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map