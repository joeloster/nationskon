function Queue_range_alt({ callback, updated, value, range }) {
    return (
        <button
            onClick={() => callback(range)}
            className={`w-19 ${value === range && updated ? "bg-blue-600 text-white" : value === range ? "bg-gray-400" : "bg-gray-200"} text-gray-700 text-center text-sm p-2 rounded-full`}
        >
            {range}
        </button>
    );
}

export default Queue_range_alt;
