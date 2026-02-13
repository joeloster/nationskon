import { useState, useEffect } from "react";

import get_latest_queue_range from "../api/get_latest_queue_range.js";
import get_one_in_one_out from "../api/get_one_in_one_out.js";
import One_in_one_out_icon from "../icons/One_in_one_out_icon.jsx";
import Queue_icon from "../icons/Queue_icon.jsx";
import mock_queue_ranges from "../misc/mock_queue_ranges.js";

function Custom_popup({ nation, type }) {
    const [queue_ranges, set_queue_ranges] = useState([]);
    const [one_in_one_out, set_one_in_one_out] = useState(false);

    const address = nation.address.split(",");

    useEffect(() => {
        const filtered_mock = mock_queue_ranges.filter((e) => e.nation_id === nation.id);
        set_queue_ranges(filtered_mock);
    }, []);

    useEffect(() => {
        async function load_queue_ranges() {
            const res = await get_latest_queue_range(nation.id);

            if (!res) return;

            set_queue_ranges(res);
        }

        async function load_one_in_one_out() {
            const res = await get_one_in_one_out(nation.id);

            if (!res) return;

            set_one_in_one_out(res);
        }

        load_queue_ranges();
        load_one_in_one_out();
    }, []);

    function TimeTable({ order }) {
        if (queue_ranges.length < order + 1) return;

        const time = queue_ranges[order].updated_at.slice(-8).slice(0, 5);

        return (
            <div
                className={`flex items-center gap-4 w-full text-lg ${order === 1 ? "opacity-80" : order === 2 ? "opacity-60" : ""}`}
            >
                <div className="flex">
                    <Queue_icon />
                    <p className="flex justify-center w-20">{queue_ranges[order].queue_range}</p>
                </div>

                <p>{time}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 h-60">
            <div className="flex gap-6 items-center">
                <img src={nation.logo_url} alt="" style={{ width: 70 }} />
                <div className="flex flex-col">
                    <p className="text-2xl font-semibold">{nation.name}</p>

                    <p>{type === "pub" ? nation.pub : nation.club}</p>
                    <div className="flex gap-2">
                        <span>{address[0]}</span>
                        <span>{address[2]}</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {one_in_one_out && (
                    <div className="flex gap-4 items-center text-red-600">
                        <One_in_one_out_icon />
                        <p className="text-lg">En in en ut</p>
                    </div>
                )}
                <div>
                    {queue_ranges.length > 0 ? (
                        <div className="flex flex-col gap-2">
                            <TimeTable order={0} />
                            <TimeTable order={1} />
                            <TimeTable order={2} />
                        </div>
                    ) : (
                        <p className="text-lg">Ingen registrerad längd på kön</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Custom_popup;
