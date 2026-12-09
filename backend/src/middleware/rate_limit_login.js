import create_rate_limit from "./create_rate_limit.js";

// Only failed attempts count, so a correct login never uses up the limit.
const rate_limit_login = create_rate_limit({
	per_minute: 5,
	per_hour: 20,
	skipSuccessfulRequests: true,
});

export default rate_limit_login;
