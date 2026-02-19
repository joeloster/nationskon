import { use_user_page_context } from "../../contexts/User_page_context";

function User_header() {
    const { view } = use_user_page_context();

    return (
        <div
            className={`fixed top-0 w-full z-10 p-4 h-18 text-blue-600 ${view === "map" ? "bg-transparent" : "bg-blue-50"}`}
        >
            <p className="text-3xl font-bold">Nationskön.se</p>
        </div>
    );
}

export default User_header;
