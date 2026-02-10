import express from "express";
import post_queue_range from "./funcs/post_queue_range.js";
import post_one_in_one_out from "./funcs/post_one_in_one_out.js";
import get_latest_queue_range from "./funcs/get_latest_queue_range.js";
import get_one_in_one_out from "./funcs/get_one_in_one_out.js";

const router = express.Router();

router.post("/post_queue_range", post_queue_range);
router.post("/submit_one_in_one_out", post_one_in_one_out);
router.get("/get_latest_queue_range/:nation_id", get_latest_queue_range);
router.get("get_one_in_one_out/:nation_id", get_one_in_one_out);

export default router;
