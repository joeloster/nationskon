function Queue_range_alt({ callback, value, range }) {
    return (
        <button
            onClick={() => callback(range)}
            className={`w-19 ${value === range ? "bg-blue-600 text-white" : "bg-gray-200"} text-gray-700 text-center text-sm p-2 rounded-full`}
        >
            {range}
        </button>
    );
}

export default Queue_range_alt;
