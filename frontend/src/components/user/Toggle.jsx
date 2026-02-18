import { use_user_page_context } from "../../contexts/User_page_context.jsx";
import List_icon from "../../icons/List_icon.jsx";
import Map_icon from "../../icons/Map_icon.jsx";

function Toggle_view() {
    const { view, set_view } = use_user_page_context();

    return (
        <div className="flex items-center gap-2 bg-gray-200 rounded-full p-1">
            <button
                className={`w-20 px-4 py-2 rounded-full transition-all duration-300 flex justify-center ${
                    view === "list"
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-transparent text-gray-600 hover:text-black"
                }`}
                onClick={() => set_view("list")}
            >
                <List_icon />
            </button>
            <button
                className={`w-20 px-4 py-2 rounded-full transition-all duration-300 flex justify-center ${
                    view === "map"
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-transparent text-gray-600 hover:text-black"
                }`}
                onClick={() => set_view("map")}
            >
                <Map_icon />
            </button>
        </div>
    );
}

export default Toggle_view;
