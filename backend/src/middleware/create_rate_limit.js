import { rateLimit } from "express-rate-limit";

// Rate limits are keyed on req.ip (the library default, with IPv6 subnet grouping).
// In production req.ip is the real visitor IP: nginx only trusts the CF-Connecting-IP
// header from Cloudflare's IP ranges (real_ip module) and Express trusts nginx ("trust proxy").
function create_rate_limit({ per_minute, per_hour, ...options }) {
	const shared = {
		standardHeaders: true,
		legacyHeaders: false,
		...options,
	};

	const limit_per_minute = rateLimit({ ...shared, windowMs: 60 * 1000, limit: per_minute });
	const limit_per_hour = rateLimit({ ...shared, windowMs: 60 * 60 * 1000, limit: per_hour });

	return function rate_limit(req, res, next) {
		limit_per_minute(req, res, (err) => {
			if (err) return next(err);
			limit_per_hour(req, res, next);
		});
	};
}

export default create_rate_limit;
