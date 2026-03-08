import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import post_login from "../api/posts/post_login.js";
import { BRAND } from "../misc/consts.js";
import Loader from "../components/Loader.jsx";
import Check_icon from "../icons/Check_icon.jsx";
import X_icon from "../icons/X_icon.jsx";
import Show_password_icon from "../icons/Show_password_icon.jsx";
import Hide_password_icon from "../icons/Hide_password_icon.jsx";
import Arrow_left_icon from "../icons/Arrow_left_icon.jsx";

function Login_page() {
    const navigate = useNavigate();
    const [password, set_password] = useState("");
    const [username, set_username] = useState("");
    const [button_content, set_button_content] = useState("Logga in");
    const [show_password, set_show_password] = useState(false);

    const input_ref_one = useRef(null);
    const input_ref_two = useRef(null);

    async function handle_login() {
        set_button_content(<Loader color={"#FFFFFF"} size={20} />);

        const success = await post_login({ username: username, password: password });

        const message = success ? <Check_icon /> : <X_icon />;

        setTimeout(() => {
            set_button_content(message);
            setTimeout(() => {
                if (success) {
                    navigate("/admin");
                } else {
                    set_button_content("Logga in");
                    set_username("");
                    set_password("");
                    input_ref_one.current.focus();
                }
            }, 300);
        }, 600);
    }

    return (
        <div className="relative flex flex-col items-center justify-center h-svh">
            <a href="/" className="absolute top-6 left-6 flex gap-2 text-gray-600">
                <Arrow_left_icon />
                <p>Startsidan</p>
            </a>

            <div className="flex flex-col items-center gap-12 w-full">
                <h1 className="flex flex-col items-center">
                    <p className="text-lg text-gray-600">Välkommen till</p>
                    <a href="/" className="text-blue-600 text-3xl">
                        {BRAND}
                    </a>
                </h1>
                <div className="flex flex-col items-center gap-6 w-4/5 md:w-1/2">
                    <div className="w-full flex flex-col gap-1">
                        <p className="text-gray-600">Användarnamn</p>
                        <input
                            ref={input_ref_one}
                            type="text"
                            placeholder="t.ex. lunds-nation"
                            value={username}
                            onChange={(e) => set_username(e.target.value)}
                            className="bg-gray-50 rounded-lg p-2 border border-gray-200 outline-none focus:outline-none focus:border-gray-300 text-gray-500"
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && input_ref_two.current.value.length > 0) {
                                    handle_login();
                                } else if (e.key === "Enter") {
                                    input_ref_two.current.focus();
                                }
                            }}
                        />
                    </div>

                    <div className="w-full flex flex-col gap-1">
                        <p className="text-gray-600">Lösenord</p>
                        <div className="flex justify-center relative text-gray-500">
                            <input
                                ref={input_ref_two}
                                type={show_password ? "text" : "password"}
                                placeholder="t.ex. 02745"
                                value={password}
                                onChange={(e) => set_password(e.target.value)}
                                className="bg-gray-50 rounded-lg p-2 border border-gray-200 w-full outline-none focus:outline-none focus:border-gray-300"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && input_ref_one.current.value.length > 0) {
                                        handle_login();
                                    } else if (e.key === "Enter") {
                                        input_ref_one.current.focus();
                                    }
                                }}
                            />
                            <button
                                className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-full flex items-center justify-center"
                                onClick={() => set_show_password((prev) => !prev)}
                            >
                                {show_password ? <Hide_password_icon size="20" /> : <Show_password_icon size="20" />}
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handle_login}
                        className="bg-blue-600 text-white rounded-lg p-2 border border-gray-200 w-full flex justify-center h-11"
                    >
                        {button_content}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Login_page;
