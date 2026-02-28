import { rateLimit, ipKeyGenerator } from "express-rate-limit";

export const limit_per_minute = rateLimit({
    windowMs: 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});

export const limit_per_hour = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 1500,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"] || req.ip),
});
