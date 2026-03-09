import Queue_icon from "../../icons/Queue_icon.jsx";

function Time_table_item({ queue_range }) {
    return (
        <div className="flex gap-4 py-0.5 px-3 items-center w-fit bg-blue-50 text-blue-600 rounded-full">
            <Queue_icon size="22" />
            <p className="text-lg">{queue_range.queue_range}</p>
        </div>
    );
}

export default Time_table_item;
