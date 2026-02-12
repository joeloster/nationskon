import { useState, useEffect } from "react";

import get_latest_queue_range from "../api/get_latest_queue_range.js";
import mock_queue_ranges from "../misc/mock_queue_ranges.js";

function Custom_popup({ nation }) {
    const [queue_ranges, set_queue_ranges] = useState([]);

    const address = nation.address.split(",");

    useEffect(() => {
        const filtered_mock = mock_queue_ranges.filter((e) => e.nation_id === nation.id);
        set_queue_ranges(filtered_mock);
    }, []);

    // useEffect(() => {
    //     async function load_queue_ranges() {
    //         const res = await get_latest_queue_range(nation.id);
    //         set_queue_ranges(res);
    //     }
    //     load_queue_ranges();
    // }, []);

    function TimeTable({ order }) {
        if (queue_ranges.length < order + 1) return;

        return (
            <div className="flex gap-4">
                <p>{queue_ranges[order].updated_at}</p>
                <p>{queue_ranges[order].queue_range}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex gap-6 items-center">
                <img src={nation.logo_url} alt="" style={{ width: 70 }} />
                <div className="flex flex-col">
                    <p className="text-2xl font-semibold">{nation.name}</p>

                    {/* ska egentligen vara dynamiskt värde som beror på pub eller club */}
                    <p className="">Penthouse</p>
                    <div className="flex gap-2">
                        <span>{address[0]}</span>
                        <span>{address[2]}</span>
                    </div>
                </div>
            </div>

            <div>
                <div>
                    {queue_ranges.length > 0 ? (
                        <div className="flex flex-col gap-2">
                            <TimeTable order={0} />
                            <TimeTable order={1} />
                            <TimeTable order={2} />
                        </div>
                    ) : (
                        <p>Ingen kötid</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Custom_popup;
