import Queue_icon from "../../icons/Queue_icon.jsx";

function Time_table_item({ order, queue_ranges }) {
    if (queue_ranges.length < order + 1) return;

    const time = queue_ranges[order].updated_at.slice(-8).slice(0, 5);

    return (
        <div className={`flex items-center gap-6 w-full text-lg`}>
            <div className="flex gap-4 text-gray-500 items-center min-w-26">
                <Queue_icon />
                <p className="flex justify-start text-gray-700 font-semibold tracking-wider">
                    {queue_ranges[order].queue_range}
                </p>
            </div>

            <p>{time}</p>
        </div>
    );
}

export default Time_table_item;
