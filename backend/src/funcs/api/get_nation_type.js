import { select_nation_type } from "./queries.js";

function get_nation_type(req, res) {
    try {
        const { nation_id } = req.params;

        const data = select_nation_type(nation_id);

        if (data === false) throw new Error();

        // undefined innebär att nationen existerar men att inget värde för type har satts ännu
        // Om jag sätter default värde i db är detta dock unreachable case
        // false är default här istället
        if (data === undefined) {
            return res.status(200).json({ message: "Ok", data: false });
        }

        return res.status(200).json({ message: "Ok", data: data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_nation_type;
