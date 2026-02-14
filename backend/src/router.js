import express from "express";
import post_queue_range from "./funcs/api/post_queue_range.js";
import post_one_in_one_out from "./funcs/api/post_one_in_one_out.js";
import post_nation_type from "./funcs/api/post_nation_type.js";
import post_active_nation_type from "./funcs/api/post_active_nation_type.js";
import get_latest_queue_range from "./funcs/api/get_latest_queue_range.js";
import get_one_in_one_out from "./funcs/api/get_one_in_one_out.js";
import get_all_nations from "./funcs/api/get_all_nations.js";
import get_nation from "./funcs/api/get_nation.js";
import get_all_nation_types from "./funcs/api/get_all_nation_types.js";
import get_active_nation_type from "./funcs/api/get_active_nation_type.js";

const router = express.Router();

router.post("/post_queue_range", post_queue_range);
router.post("/post_one_in_one_out", post_one_in_one_out);
router.post("/post_nation_type", post_nation_type);
router.post("/post_active_nation_type", post_active_nation_type);
router.get("/get_latest_queue_range/:nation_id", get_latest_queue_range);
router.get("/get_one_in_one_out/:nation_id", get_one_in_one_out);
router.get("/get_all_nations", get_all_nations);
router.get("/get_nation", get_nation);
router.get("/get_all_nation_types/:nation_id", get_all_nation_types);
router.get("/get_active_nation_type/:nation_id", get_active_nation_type);

// sätter en cookie med nation_id (dev)
router.get("/set_test_cookie/:nation_id", (req, res) => {
    res.cookie("nation_id", req.params.nation_id, {
        httpOnly: false,
        secure: false,
        sameSite: "lax",
    });
    res.json({ message: "Cookie set!", nation_id: req.params.nation_id });
});

export default router;
