import { useState, useEffect } from "react";

import { load_type } from "../misc/load_data.js";
import List_item from "./List_item";

function List_view({ nations }) {
    return (
        <div className="relative top-20 flex flex-col items-center gap-4 p-4 pb-20">
            {nations.map((n) => {
                const [type, set_type] = useState("club");

                // useEffect(() => {
                //     load_type(n, set_type);
                // }, []);

                return <List_item key={n.id} nation={n} type={type} />;
            })}
        </div>
    );
}

export default List_view;
