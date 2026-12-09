import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Always load backend/.env, regardless of which directory the server is started from.
dotenv.config({ path: path.resolve(dirname, "../.env"), quiet: true });

const REQUIRED = ["JWT_SECRET", "SUPER_ADMIN_TOKEN", "RESEND_API_KEY", "EMAIL_FROM"];

const missing = REQUIRED.filter((key) => !process.env[key]);

if (missing.length > 0) {
	console.error(
		`Missing required environment variables: ${missing.join(", ")}\n` +
			"Copy backend/.env.example to backend/.env and fill in the values.",
	);
	process.exit(1);
}

export const JWT_SECRET = process.env.JWT_SECRET;
export const SUPER_ADMIN_TOKEN = process.env.SUPER_ADMIN_TOKEN;
export const RESEND_API_KEY = process.env.RESEND_API_KEY;
export const EMAIL_FROM = process.env.EMAIL_FROM;
