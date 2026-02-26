import express from "express";
import post_queue_range from "./funcs/api/post_queue_range.js";
import post_one_in_one_out from "./funcs/api/post_one_in_one_out.js";
import post_nation_type from "./funcs/api/post_nation_type.js";
import get_latest_queue_range from "./funcs/api/get_latest_queue_range.js";
import get_one_in_one_out from "./funcs/api/get_one_in_one_out.js";
import get_all_nations from "./funcs/api/get_all_nations.js";
import get_nation from "./funcs/api/get_nation.js";
import get_all_nation_types from "./funcs/api/get_all_nation_types.js";
import get_active_nation_type from "./funcs/api/get_active_nation_type.js";
import delete_nation_type from "./funcs/api/delete_nation_type.js";
import update_activate_nation_type from "./funcs/api/update_activate_nation_type.js";
import update_deactivate_nation_type from "./funcs/api/update_deactivate_nation_type.js";
import update_nation_type_comment from "./funcs/api/update_nation_type_comment.js";
import get_active_nation_type_comment from "./funcs/api/get_active_nation_type_comment.js";
import login from "./funcs/auth/login.js";
import logout from "./funcs/auth/logout.js";
import authenticate_admin from "./middleware/authenticate_admin.js";

const router = express.Router();

router.post("/login", login);
router.get("/verify", authenticate_admin, (req, res) => {
    res.status(200).json({ message: "OK" });
});
router.post("/logout", logout);

router.post("/post_queue_range", authenticate_admin, post_queue_range);
router.post("/post_one_in_one_out", authenticate_admin, post_one_in_one_out);
router.post("/post_nation_type", authenticate_admin, post_nation_type);

router.get("/get_latest_queue_range/:nation_id/:event_id", get_latest_queue_range);
router.get("/get_one_in_one_out/:nation_id/:event_id", get_one_in_one_out);
router.get("/get_all_nations", get_all_nations);
router.get("/get_nation", authenticate_admin, get_nation);
router.get("/get_all_nation_types/:nation_id", get_all_nation_types);
router.get("/get_active_nation_type/:nation_id", get_active_nation_type);
router.get("/get_event_comment/:nation_id/:event_id", get_active_nation_type_comment);

router.delete("/delete_nation_type/:event_id", authenticate_admin, delete_nation_type);

router.patch("/activate_nation_type", authenticate_admin, update_activate_nation_type);
router.patch("/deactivate_nation_type", authenticate_admin, update_deactivate_nation_type);
router.patch("/update_event_comment", authenticate_admin, update_nation_type_comment);

export default router;
