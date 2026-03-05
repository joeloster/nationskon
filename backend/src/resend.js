import { Resend } from "resend";
import { DEV_RESEND_KEY } from "./consts.js";

const resend = new Resend(DEV_RESEND_KEY);

export default resend;
