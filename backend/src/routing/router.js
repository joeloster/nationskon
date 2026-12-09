import express from "express";
import post_queue_range from "../funcs/api/posts/post_queue_range.js";
import post_one_in_one_out from "../funcs/api/posts/post_one_in_one_out.js";
import post_nation_type from "../funcs/api/posts/post_nation_type.js";
import post_table_availability from "../funcs/api/posts/post_table_availability.js";
import post_user_report from "../funcs/api/posts/post_user_report.js";
import get_all_nations from "../funcs/api/gets/get_all_nations.js";
import get_nation from "../funcs/api/gets/get_nation.js";
import get_all_nation_types from "../funcs/api/gets/get_all_nation_types.js";
import get_active_nation_type from "../funcs/api/gets/get_active_nation_type.js";
import get_event_info from "../funcs/api/gets/get_event_info.js";
import delete_nation_type from "../funcs/api/deletes/delete_nation_type.js";
import update_activate_nation_type from "../funcs/api/patches/update_activate_nation_type.js";
import update_deactivate_nation_type from "../funcs/api/patches/update_deactivate_nation_type.js";
import update_nation_type_comment from "../funcs/api/patches/update_nation_type_comment.js";
import login from "../funcs/auth/login.js";
import logout from "../funcs/auth/logout.js";
import authenticate_admin from "../middleware/authenticate_admin.js";
import rate_limit_public from "../middleware/rate_limit_public.js";
import rate_limit_user_reports from "../middleware/rate_limit_user_reports.js";
import rate_limit_login from "../middleware/rate_limit_login.js";
import super_admin_router from "./super_admin_router.js";
import authenticate_super_admin from "../middleware/authenticate_super_admin.js";

const router = express.Router();

router.post("/login", rate_limit_login, login);
router.get("/verify", authenticate_admin, (req, res) => {
	res.status(200).json({ message: "OK" });
});
router.post("/logout", logout);
router.post("/post_queue_range", authenticate_admin, post_queue_range);
router.post("/post_one_in_one_out", authenticate_admin, post_one_in_one_out);
router.post("/post_nation_type", authenticate_admin, post_nation_type);
router.post("/post_table_availability", authenticate_admin, post_table_availability);
router.post("/post_user_report", rate_limit_user_reports, post_user_report);
router.get("/get_all_nations", rate_limit_public, get_all_nations);
router.get("/get_nation", authenticate_admin, get_nation);
router.get("/get_all_nation_types/:nation_id", authenticate_admin, get_all_nation_types);
router.get("/get_active_nation_type/:nation_id", rate_limit_public, get_active_nation_type);
router.get("/get_event_info/:nation_id/:event_id/:event_type", rate_limit_public, get_event_info);
router.delete("/delete_nation_type/:event_id", authenticate_admin, delete_nation_type);
router.patch("/activate_nation_type", authenticate_admin, update_activate_nation_type);
router.patch("/deactivate_nation_type", authenticate_admin, update_deactivate_nation_type);
router.patch("/update_event_comment", authenticate_admin, update_nation_type_comment);
router.use("/admin", authenticate_super_admin, super_admin_router);

export default router;
