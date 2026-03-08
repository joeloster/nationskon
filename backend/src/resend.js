import { Resend } from "resend";
import { RESEND_KEY } from "./consts.js";
import { DEV_RESEND_KEY } from "./consts.js";

const resend = new Resend(DEV_RESEND_KEY);

export default resend;
