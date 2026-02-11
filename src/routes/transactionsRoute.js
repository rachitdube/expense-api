import express from "express";
import {
  createTransaction,
  deleteTransactionById,
  getTransactionsByUserId,
  getTransactionSummaryByUserId,
} from "../controllers/transactionControllers.js";

const router = express.Router();

// More specific routes must come before generic param routes
router.get("/summary/:userId", getTransactionSummaryByUserId);

router.get("/:userId", getTransactionsByUserId);

router.post("/", createTransaction);

router.delete("/:id", deleteTransactionById);

export default router;
