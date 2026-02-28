import { rateLimit, ipKeyGenerator } from "express-rate-limit";

const limit_per_minute = rateLimit({
    windowMs: 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});

const limit_per_hour = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 1500,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});

function rate_limit_public(req, res, next) {
    if (req.cookies.admin_token) {
        next();
        return;
    }

    limit_per_minute(req, res, (err) => {
        if (err) return next(err);
        limit_per_hour(req, res, next);
    });
}

export default rate_limit_public;
