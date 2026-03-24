import fetcher from "../../misc/fetcher.js";

async function post_table_availability(body) {
	const res = await fetcher("post_table_availability", "POST", body);

	return res.ok;
}

export default post_table_availability;
