import { useState } from "react";
import { useNavigate } from "react-router-dom";

import post_logout from "../../api/posts/post_logout.js";
import { BRAND } from "../../misc/consts.js";
import Check_icon from "../../icons/Check_icon.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Logout_icon from "../../icons/Logout_icon.jsx";
import Loader from "../Loader.jsx";

function Admin_header() {
    const navigate = useNavigate();
    const [button_content, set_button_content] = useState("Säker ?");
    const [logout_step, set_logout_step] = useState(false);

    function next_step() {
        set_logout_step(true);
        setTimeout(() => {
            set_logout_step(false);
        }, 3000);
    }

    async function handle_logout() {
        set_button_content(<Loader color={"#9f0712"} size={16} />);

        const success = await post_logout();

        const message = success ? <Check_icon size="20" /> : <X_icon size="20" />;

        setTimeout(() => {
            set_button_content(message);
            setTimeout(() => {
                if (success) {
                    navigate("/login");
                } else {
                    set_button_content("Säker ?");
                }
            }, 300);
        }, 600);
    }

    return (
        <div className="sticky top-0 z-10 flex justify-between p-4 text-blue-600 bg-white">
            <p className="text-3xl font-bold">
                {BRAND} <span className="text-xl font-light">- admin</span>
            </p>
            {!logout_step ? (
                <button onClick={next_step} className="text-gray-600 flex justify-center pt-2">
                    <Logout_icon />
                </button>
            ) : (
                <button onClick={handle_logout} className="text-red-800 flex justify-center pt-2">
                    {button_content}
                </button>
            )}
        </div>
    );
}

export default Admin_header;
