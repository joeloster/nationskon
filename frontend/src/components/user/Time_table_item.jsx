import Queue_icon from "../../icons/Queue_icon.jsx";

function Time_table_item({ queue_range }) {
    return (
        <div className="flex items-center gap-6 w-full text-lg text-gray-700">
            <div className="flex gap-4 text-gray-500 items-center min-w-30">
                <Queue_icon />
                <p className="flex justify-start font-semibold tracking-wider">{queue_range.queue_range}</p>
            </div>
        </div>
    );
}

export default Time_table_item;
