import Menu_icon from "../icons/Menu_icon";

function User_header() {
    return (
        <div className="flex justify-between items-center absolute top-0 w-full z-10 p-4 text-blue-600">
            <p className="text-3xl font-bold">{"< placeholder >"}</p>
            <button>
                <Menu_icon size="30" />
            </button>
        </div>
    );
}

export default User_header;
