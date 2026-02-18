import Queue_icon from "../../icons/Queue_icon.jsx";

function Time_table_item({ order, queue_ranges }) {
    if (queue_ranges.length < order + 1) return;

    const time = queue_ranges[order].updated_at.slice(-8).slice(0, 5);

    return (
        <div
            className={`flex items-center gap-4 w-full text-lg ${order === 1 ? "opacity-70" : order === 2 ? "opacity-50" : ""}`}
        >
            <div className="flex">
                <Queue_icon />
                <p className="flex justify-center w-20">{queue_ranges[order].queue_range}</p>
            </div>

            <p>{time}</p>
        </div>
    );
}

export default Time_table_item;
