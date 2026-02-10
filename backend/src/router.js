import express from "express";
import post_queue_range from "./funcs/api/post_queue_range.js";
import post_one_in_one_out from "./funcs/api/post_one_in_one_out.js";
import get_latest_queue_range from "./funcs/api/get_latest_queue_range.js";
import get_one_in_one_out from "./funcs/api/get_one_in_one_out.js";
import get_all_nations from "./funcs/api/get_all_nations.js";
import get_nation from "./funcs/api/get_nation.js";

const router = express.Router();

router.post("/post_queue_range", post_queue_range);
router.post("/submit_one_in_one_out", post_one_in_one_out);
router.get("/get_latest_queue_range/:nation_id", get_latest_queue_range);
router.get("/get_one_in_one_out/:nation_id", get_one_in_one_out);
router.get("/get_all_nations", get_all_nations);
router.get("/get_nation/:ref", get_nation);

export default router;
