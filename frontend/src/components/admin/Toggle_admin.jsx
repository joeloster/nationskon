function Toggle_admin({ setter, value }) {
    return (
        <div className={`flex items-center gap-2 ${value ? "bg-blue-600" : "bg-gray-200"} rounded-full h-6 p-1`}>
            <button
                className={`w-6 h-4 rounded-full transition-all duration-300 flex justify-center ${
                    !value ? "bg-white" : "bg-transparent"
                }`}
                onClick={() => setter(false)}
            ></button>
            <button
                className={`w-6 h-4 rounded-full transition-all duration-300 flex justify-center ${
                    value ? "bg-white" : "bg-transparent"
                }`}
                onClick={() => setter(true)}
            ></button>
        </div>
    );
}

export default Toggle_admin;
