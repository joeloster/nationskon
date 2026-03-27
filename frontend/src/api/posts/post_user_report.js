import fetcher from "../../misc/fetcher.js";

async function post_user_report(body) {
	const res = await fetcher("post_user_report", "POST", body);

	return res.ok;
}

export default post_user_report;
