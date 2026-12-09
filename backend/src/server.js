import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import router from "./routing/router.js";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const dist_path = path.join(dirname, "../../frontend/dist");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
	helmet({
		contentSecurityPolicy: {
			directives: {
				...helmet.contentSecurityPolicy.getDefaultDirectives(),
				"img-src": ["'self'", "tile.jawg.io", "*.jawg.io", "data:"],
			},
		},
	}),
);

// Trust the one proxy in front of us (nginx) so req.ip is the visitor's IP, not 127.0.0.1.
app.set("trust proxy", 1);

app.use("/api", router);

app.use(express.static(dist_path));
app.get("/{*path}", (req, res) => {
	res.sendFile(path.join(dist_path, "index.html"));
});

app.listen(3039, "127.0.0.1");
