import { useState, useEffect } from "react";

import get_active_nation_type from "../../api/gets/get_active_nation_type.js";
import load_data from "../../misc/load_data.js";
import Nation_info from "./Nation_info.jsx";

function Nation_item({ nation, wrapper_style }) {
    const [nation_type, set_nation_type] = useState({});

    useEffect(() => {
        load_data({ nation_id: nation.id, getter: get_active_nation_type, setter: set_nation_type });
    }, [nation.id]);

    return (
        <Nation_info nation={nation} type={nation_type.type ? nation_type : undefined} wrapper_style={wrapper_style} />
    );
}

export default Nation_item;
