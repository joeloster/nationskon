import { useState, useEffect } from "react";

import get_latest_queue_range from "../api/get_latest_queue_range.js";
import get_one_in_one_out from "../api/get_one_in_one_out.js";
import { load_data } from "../misc/load_data.js";
import One_in_one_out_icon from "../icons/One_in_one_out_icon.jsx";
import Time_table_item from "./Time_table_item.jsx";
import mock_queue_ranges from "../misc/mock_queue_ranges.js";

function Nation_info({ nation, type, wrapper_style }) {
    const [queue_ranges, set_queue_ranges] = useState([]);
    const [one_in_one_out, set_one_in_one_out] = useState(false);

    const address = nation.address.split(",");

    useEffect(() => {
        const filtered_mock = mock_queue_ranges.filter((e) => e.nation_id === nation.id);
        set_queue_ranges(filtered_mock);
    }, []);

    // useEffect(() => {
    //     load_data(nation.id, get_latest_queue_range, set_queue_ranges);
    //     load_data(nation.id, get_one_in_one_out, set_one_in_one_out);
    // }, []);

    if (type) {
        return (
            <div className={wrapper_style}>
                <div className="flex gap-6 items-center">
                    <img src={nation.logo_url} alt="" style={{ width: 70 }} />
                    <div className="flex flex-col">
                        <p className="text-2xl font-semibold">{nation.name}</p>
                        <div className="flex gap-2">
                            <p>{type.name}</p>
                            <p>{type.open_hours}</p>
                        </div>
                        <div className="flex gap-2">
                            <span>{address[0]}</span>
                            <span>{address[2]}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 p-4">
                    {one_in_one_out && (
                        <div className="flex gap-4 items-center text-red-600">
                            <One_in_one_out_icon />
                            <p className="text-lg">En in en ut</p>
                        </div>
                    )}
                    <div>
                        {queue_ranges.length > 0 ? (
                            <div className="flex flex-col gap-2">
                                <Time_table_item order={0} queue_ranges={queue_ranges} />
                                <Time_table_item order={1} queue_ranges={queue_ranges} />
                                <Time_table_item order={2} queue_ranges={queue_ranges} />
                            </div>
                        ) : (
                            <p className="text-lg">Ingen registrerad längd på kön</p>
                        )}
                    </div>
                </div>
            </div>
        );
    } else {
        return (
            <div className={wrapper_style}>
                <div className="flex gap-6 items-center">
                    <img src={nation.logo_url} alt="" style={{ width: 70 }} />
                    <div className="flex flex-col">
                        <p className="text-2xl font-semibold">{nation.name}</p>
                        <div className="flex gap-2">
                            <span>{address[0]}</span>
                            <span>{address[2]}</span>
                        </div>
                    </div>
                </div>
                <p className="p-4 text-lg">Inget event idag</p>
            </div>
        );
    }
}

export default Nation_info;
