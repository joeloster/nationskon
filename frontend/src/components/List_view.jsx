import { useState, useEffect } from "react";

import get_active_nation_type from "../api/get_active_nation_type.js";
import { load_data } from "../misc/load_data.js";
import Nation_info from "./Nation_info.jsx";

function List_view({ nations }) {
    return (
        <div className="relative top-20 flex flex-col items-center gap-4 p-4 pb-20">
            {nations.map((n) => {
                const [nation_type, set_nation_type] = useState({});

                // useEffect(() => {
                //     load_data(n.id, get_active_nation_type, set_nation_type);
                // }, []);

                if (nation_type.type) {
                    return (
                        <Nation_info
                            key={n.id}
                            nation={n}
                            type={nation_type}
                            wrapper_style={"rounded-lg shadow border border-gray-100 h-auto w-full md:w-2/3 p-4"}
                        />
                    );
                } else {
                    return (
                        <Nation_info
                            key={n.id}
                            nation={n}
                            wrapper_style={"rounded-lg shadow border border-gray-100 h-auto w-full md:w-2/3 p-4"}
                        />
                    );
                }
            })}
        </div>
    );
}

export default List_view;
