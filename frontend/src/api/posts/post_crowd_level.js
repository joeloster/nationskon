import fetcher from "../../misc/fetcher.js";

async function post_crowd_level(body) {
	const res = await fetcher("post_crowd_level", "POST", body);

	return res.ok;
}

export default post_crowd_level;
