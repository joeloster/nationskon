import { select_one_in_one_out } from "./queries.js";

function get_one_in_one_out(req, res) {
    try {
        const { nation_id } = req.params;

        const data = select_one_in_one_out(nation_id);

        if (data === false) throw new Error();

        // undefined innebär att nationen existerar men att inget värde för one_in_one_out har satts ännu
        // Om jag sätter default värde i db är detta dock unreachable case
        // false är default här istället
        if (data === undefined) {
            return res.status(200).json({ message: "Ok", data: false });
        }

        return res.status(200).json({ message: "Ok", data: Boolean(data.one_in_one_out) });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_one_in_one_out;
