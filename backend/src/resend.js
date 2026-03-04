import { Resend } from "resend";
import { RESEND_KEY } from "./consts.js";

const resend = new Resend(RESEND_KEY);

export default resend;
