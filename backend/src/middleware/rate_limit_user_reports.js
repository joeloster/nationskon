import create_rate_limit from "./create_rate_limit.js";

const rate_limit_user_reports = create_rate_limit({
	per_minute: 3,
	per_hour: 15,
});

export default rate_limit_user_reports;
