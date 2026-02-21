import { useState, useEffect } from "react";

import get_latest_queue_range from "../../api/gets/get_latest_queue_range.js";
import get_one_in_one_out from "../../api/gets/get_one_in_one_out.js";
import load_data from "../../misc/load_data.js";

import One_in_one_out_icon from "../../icons/One_in_one_out_icon.jsx";
import Time_table_item from "./Time_table_item.jsx";
import No_event_icon from "../../icons/No_event_icon.jsx";

function Nation_info({ nation, type, wrapper_style }) {
    const [queue_ranges, set_queue_ranges] = useState([]);
    const [one_in_one_out, set_one_in_one_out] = useState(false);

    const address = nation.address.split(",");

    useEffect(() => {
        load_data({
            nation_id: nation.id,
            event_id: type && type.id,
            getter: get_latest_queue_range,
            setter: set_queue_ranges,
        });
        load_data({
            nation_id: nation.id,
            event_id: type && type.id,
            getter: get_one_in_one_out,
            setter: set_one_in_one_out,
        });
    }, [type]);

    if (type) {
        return (
            <div className={wrapper_style}>
                <div className="flex gap-6 items-center">
                    <img src={nation.logo_url} alt="" style={{ width: 70 }} />
                    <div className="flex flex-col w-full">
                        <div className="flex justify-between items-center">
                            <p className="text-2xl font-semibold">{nation.name}</p>

                            <div className="rounded-full bg-green-50 border border-gray-100 py-0.5 px-3 text-green-500 text-sm">
                                aktiv
                            </div>
                        </div>

                        <div className="flex gap-2 text-gray-600">
                            <p>{type.name}</p>
                            <p>{type.open_hours}</p>
                        </div>
                        <div className="flex gap-2 text-gray-600">
                            <span>{address[0]}</span>
                            <span>{address[2]}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 p-4">
                    {one_in_one_out && (
                        <div className="flex gap-4 items-center rounded-full bg-red-50 border border-gray-100 py-0.5 px-3 text-red-500 text-sm w-fit">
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
                            // nått bättre meddelande?
                            <p className="text-lg">Ingen registrerad längd på kön</p>
                        )}
                    </div>
                </div>
            </div>
        );
    }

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
            <div className="grow flex flex-col gap-2 items-center justify-center text-gray-500 pt-6">
                <No_event_icon size="40" />
                <p>Inget aktivt event</p>
            </div>
        </div>
    );
}

export default Nation_info;
