import { useState, useEffect } from "react";

import get_event_info from "../../api/gets/get_event_info.js";
import One_in_one_out_icon from "../../icons/One_in_one_out_icon.jsx";
import Time_table_item from "./Time_table_item.jsx";
import No_event_icon from "../../icons/No_event_icon.jsx";
import Clock_icon from "../../icons/Clock_icon.jsx";
import Map_icon from "../../icons/Map_icon.jsx";
import Comment_icon from "../../icons/Comment_icon.jsx";
import Pub_icon from "../../icons/Pub_icon.jsx";
import Club_icon from "../../icons/Club_icon.jsx";

function Nation_info({ nation, type, wrapper_style }) {
    const [queue_range, set_queue_range] = useState({});
    const [one_in_one_out, set_one_in_one_out] = useState({ one_in_one_out: false, updated_at: "" });
    const [comment, set_comment] = useState({ comment: "", updated_at: "" });

    const address = nation.address.split(",");

    const times = [queue_range?.updated_at, comment?.updated_at, one_in_one_out?.updated_at]
        .filter(Boolean)
        .map((t) => new Date(t + "Z"));

    const activated_event_time = new Date(type?.updated_at + "Z");

    const latest_time = new Date(Math.max(...times, activated_event_time));

    const local_time = latest_time.toLocaleString("sv-SE", {
        timeZone: "Europe/Stockholm",
    });

    const update = local_time.slice(-8).slice(0, 5);

    useEffect(() => {
        async function load_event_info() {
            if (!nation?.id || !type?.id) return;

            const res = await get_event_info(nation.id, type && type.id);

            if (res.ok) {
                const { one_in_one_out, queue_range, comment } = res.data;

                set_one_in_one_out(one_in_one_out ?? { one_in_one_out: false, updated_at: "" });
                set_queue_range(queue_range ?? {});
                set_comment(comment ?? { comment: "", updated_at: "" });
            }
        }

        load_event_info();
    }, [nation?.id, type?.id]);

    if (type) {
        return (
            <div className={wrapper_style}>
                <div className="flex flex-col gap-6 p-4 items-start">
                    <div className="flex flex-col gap-4 w-full">
                        <div className="flex gap-6 w-full">
                            <img src={nation.logo_url} alt="" style={{ width: 70, height: 70 }} />
                            <div className="flex flex-col w-full">
                                <div className="flex justify-between items-center">
                                    <p className="text-xl md:text-2xl font-semibold">{nation.name}</p>

                                    <div className="rounded-full bg-green-50 border border-gray-100 py-0.5 px-3 text-green-600 text-sm">
                                        aktiv
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    {type.type === "pub" ? <Pub_icon size="18" /> : <Club_icon size="18" />}
                                    <p className="break-all">{type.name}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 w-full">
                        <div className="flex items-center gap-3 text-green-600">
                            <Clock_icon size="20" />
                            <p className="text-gray-600">{type.open_hours}</p>
                        </div>

                        <div className="flex items-center gap-3 text-green-600">
                            <Map_icon size="20" />
                            <div className="flex gap-2 text-gray-600">
                                <span>{address[0]}</span>
                                <span>{address[2]}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="border-t border-gray-300 my-2 mx-4"></hr>

                <div className="flex flex-col gap-5 p-4">
                    {one_in_one_out.one_in_one_out && (
                        <div className="flex gap-4 items-center rounded-full bg-red-50 border border-gray-100 py-0.5 px-3 text-red-500 text-sm w-fit">
                            <One_in_one_out_icon />
                            <p className="text-lg">En in en ut</p>
                        </div>
                    )}
                    <div className="flex flex-col px-3 gap-3 text-gray-600">
                        {queue_range.queue_range ? (
                            <Time_table_item queue_range={queue_range} />
                        ) : (
                            <p className="text-lg">Ingen registrerad längd på kön</p>
                        )}
                        {comment.comment !== "" && (
                            <div className="flex items-start gap-4">
                                <div className="pt-0.5">
                                    <Comment_icon size="24" />
                                </div>

                                <p className="text-lg break-all">{comment.comment}</p>
                            </div>
                        )}
                        {update && (
                            <div className="flex gap-3 text-sm text-gray-500">
                                <p>Uppdaterad</p>
                                {update}
                            </div>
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
                <div className="flex flex-col gap-2">
                    <p className="text-xl md:text-2xl font-semibold">{nation.name}</p>
                    <div className="flex items-center gap-3 text-green-600">
                        <Map_icon size="20" />
                        <div className="flex gap-2 text-gray-500">
                            <span>{address[0]}</span>
                            <span>{address[2]}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="grow flex flex-col gap-1 items-center justify-center pt-6">
                <No_event_icon size="30" />
                <p>Inget aktivt event</p>
            </div>
        </div>
    );
}

export default Nation_info;
