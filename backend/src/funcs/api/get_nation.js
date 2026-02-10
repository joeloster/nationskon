import { select_nation } from "./queries.js";

function get_nation(req, res) {
    try {
        const { ref } = req.params;

        const data = select_nation(ref);

        if (!data) throw new Error();

        return res.status(200).json({ message: "Ok", data: data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_nation;
