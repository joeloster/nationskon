import express from "express";
import submit_queue_range from "./funcs/submit_queue_range.js";
import submit_one_in_one_out from "./funcs/submit_one_in_one_out.js";

const router = express.Router();

router.post("/submit_queue_range", submit_queue_range);
router.post("/submit_one_in_one_out", submit_one_in_one_out);

export default router;
