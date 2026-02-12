import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import job from "./config/cron.js";

if (process.env.NODE_ENV === "production") job.start();

dotenv.config();
const PORT = process.env.PORT;
const app = express();

app.use(cors());
app.use(express.json());
app.use(rateLimiter);
//middleware
app.use("/api/transactions", transactionsRoute);

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("server is running on the PORT:", PORT);
  });
});
