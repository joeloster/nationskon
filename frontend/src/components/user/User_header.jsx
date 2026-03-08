import { BRAND } from "../../misc/consts.js";
import { use_user_page_context } from "../../contexts/User_page_context.jsx";
import Login_icon from "../../icons/Login_icon.jsx";

function User_header() {
    const { view } = use_user_page_context();

    return (
        <div
            className={`flex justify-between fixed top-0 w-full z-10 p-4 h-18 text-blue-600 ${view === "map" ? "bg-transparent pointer-events-none" : "bg-blue-50"}`}
        >
            <p className="text-3xl font-bold">{BRAND}</p>

            <a href="/admin" className="pointer-events-auto pt-1.25">
                <Login_icon size="28" />
            </a>
        </div>
    );
}

export default User_header;
