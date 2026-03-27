import { rateLimit, ipKeyGenerator } from "express-rate-limit";

const rate_limit_user_reports = rateLimit({
	windowMs: 60 * 1000,
	limit: 3,
	standardHeaders: true,
	legacyHeaders: false,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});

export default rate_limit_user_reports;
