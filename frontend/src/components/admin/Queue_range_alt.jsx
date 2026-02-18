function Queue_range_alt({ callback, value, range }) {
    return (
        <button
            onClick={() => callback(range)}
            className={`w-19 ${value === range ? "bg-gray-400" : "bg-gray-200"} text-black text-center text-sm p-2 rounded-lg`}
        >
            {range}
        </button>
    );
}

export default Queue_range_alt;
