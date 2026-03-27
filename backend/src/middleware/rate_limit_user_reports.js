import { rateLimit, ipKeyGenerator } from "express-rate-limit";

const limit_user_reports_per_minute = rateLimit({
	windowMs: 60 * 1000,
	limit: 3,
	standardHeaders: true,
	legacyHeaders: false,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});

const limit_user_reports_per_hour = rateLimit({
	windowMs: 60 * 60 * 1000,
	limit: 15,
	standardHeaders: true,
	legacyHeaders: false,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});

function rate_limit_user_reports(req, res, next) {
	limit_user_reports_per_minute(req, res, (err) => {
		if (err) return next(err);
		limit_user_reports_per_hour(req, res, next);
	});
}

export default rate_limit_user_reports;
