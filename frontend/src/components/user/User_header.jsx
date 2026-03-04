import { BRAND } from "../../misc/consts.js";
import { use_user_page_context } from "../../contexts/User_page_context.jsx";

function User_header() {
    const { view } = use_user_page_context();

    return (
        <div
            className={`flex justify-between items-baseline fixed top-0 w-full z-10 p-4 h-18 text-blue-600 ${view === "map" ? "bg-transparent pointer-events-none" : "bg-blue-50"}`}
        >
            <p className="text-3xl font-bold">{BRAND}</p>

            <a href="/admin" className="hover:scale-105 pointer-events-auto">
                Admin
            </a>
        </div>
    );
}

export default User_header;
