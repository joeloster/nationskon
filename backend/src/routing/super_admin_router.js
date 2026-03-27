import express from "express";
import update_passwords from "../admin/update_passwords.js";
import update_single_password from "../admin/update_single_password.js";
import create_nation from "../admin/create_nation.js";
import create_admin from "../admin/create_admin.js";
import get_event_logs from "../admin/get_event_logs.js";
import get_all_nation_types from "../funcs/api/gets/get_all_nation_types.js";
import get_nations from "../admin/get_nations.js";
import get_admins from "../admin/get_admins.js";
import get_user_reports from "../admin/get_user_reports.js";
import delete_nation from "../admin/delete_nation.js";
import delete_admin from "../admin/delete_admin.js";

const super_admin_router = express.Router();

super_admin_router.post("/update_passwords", update_passwords);
super_admin_router.post("/update_single_password", update_single_password);
super_admin_router.post("/create_nation", create_nation);
super_admin_router.post("/create_admin", create_admin);
super_admin_router.get("/get_event_logs", get_event_logs);
super_admin_router.get("/get_events/:nation_id", get_all_nation_types);
super_admin_router.get("/get_nations", get_nations);
super_admin_router.get("/get_admins", get_admins);
super_admin_router.get("/get_user_reports", get_user_reports);
super_admin_router.delete("/delete_nation", delete_nation);
super_admin_router.delete("/delete_admin", delete_admin);

export default super_admin_router;
