import express from "express";
import cors from "cors";
import path from "path";

import kkRoutes from "./routes/kk.js";
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/kk", kkRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`KK backend running on port ${PORT}`));
