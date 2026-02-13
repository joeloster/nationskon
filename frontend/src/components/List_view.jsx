import { useState, useEffect } from "react";

import { load_type } from "../misc/load_data.js";
import Nation_info from "./Nation_info.jsx";

function List_view({ nations }) {
    return (
        <div className="relative top-20 flex flex-col items-center gap-4 p-4 pb-20">
            {nations.map((n) => {
                const [type, set_type] = useState("club");

                // useEffect(() => {
                //     load_type(n, set_type);
                // }, []);

                return (
                    <Nation_info
                        key={n.id}
                        nation={n}
                        type={type}
                        class_name={"rounded-lg shadow border border-gray-100 h-auto w-full md:w-2/3 p-4"}
                    />
                );
            })}
        </div>
    );
}

export default List_view;
