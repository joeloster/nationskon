import { select_all_nations } from "./queries.js";

function get_all_nations(req, res) {
    try {
        const data = select_all_nations();

        if (data === false) throw new Error();

        return res.status(200).json({ message: "Ok", data: data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_all_nations;
