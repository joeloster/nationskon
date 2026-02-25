import Queue_icon from "../../icons/Queue_icon.jsx";

function Time_table_item({ queue_range }) {
    return (
        <div className="flex gap-4 text-gray-600 text-lg items-center min-w-30">
            <Queue_icon />
            <p className="flex justify-start tracking-wider">{queue_range.queue_range}</p>
        </div>
    );
}

export default Time_table_item;
