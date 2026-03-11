import express from "express";
import authenticate_super_admin from "../middleware/authenticate_super_admin.js";
import update_passwords from "../admin/update_passwords.js";
import update_single_password from "../admin/update_single_password.js";
import create_nation from "../admin/create_nation.js";
import create_admin from "../admin/create_admin.js";
import get_event_logs from "../admin/get_event_logs.js";
import get_all_nation_types from "../funcs/api/gets/get_all_nation_types.js";
import get_nations from "../admin/get_nations.js";
import get_admins from "../admin/get_admins.js";
import delete_nation from "../admin/delete_nation.js";
import delete_admin from "../admin/delete_admin.js";

const super_admin_router = express.Router();

super_admin_router.post("/update_passwords", authenticate_super_admin, update_passwords);
super_admin_router.post("/update_single_password", authenticate_super_admin, update_single_password);
super_admin_router.post("/create_nation", authenticate_super_admin, create_nation);
super_admin_router.post("/create_admin", authenticate_super_admin, create_admin);
super_admin_router.get("/get_event_logs", authenticate_super_admin, get_event_logs);
super_admin_router.get("/get_events/:nation_id", authenticate_super_admin, get_all_nation_types);
super_admin_router.get("/get_nations", authenticate_super_admin, get_nations);
super_admin_router.get("/get_admins", authenticate_super_admin, get_admins);
super_admin_router.delete("/delete_nation", authenticate_super_admin, delete_nation);
super_admin_router.delete("/delete_admin", authenticate_super_admin, delete_admin);

export default super_admin_router;
