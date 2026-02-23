import { useState } from "react";
import Check_icon from "../icons/Check_icon";
import X_icon from "../icons/X_icon";

function Login_page() {
    const [password, set_password] = useState("");
    const [username, set_username] = useState("");
    const [button_content, set_button_content] = useState("Logga in");

    function handle_login() {
        // login func
    }

    return (
        <div className="flex flex-col items-center justify-center h-svh">
            <div className="flex flex-col items-center gap-12 w-full">
                <h1 className="flex flex-col items-center">
                    <p className="text-lg">Välkommen till</p>
                    <p className="text-blue-600 text-3xl">Nationskön.se</p>
                </h1>
                <div className="flex flex-col items-center gap-2 w-full">
                    <input
                        type="text"
                        placeholder="användarnamn"
                        value={username}
                        onChange={(e) => set_username(e.target.value)}
                        className="bg-blue-50 rounded-lg p-2 border border-gray-200 w-2/3 md:w-1/2 outline-none focus:outline-none focus:border-gray-300 text-gray-500"
                    />
                    <input
                        type="text"
                        placeholder="lösenord"
                        value={password}
                        onChange={(e) => set_password(e.target.value)}
                        className="bg-blue-50 rounded-lg p-2 border border-gray-200 w-2/3 md:w-1/2 outline-none focus:outline-none focus:border-gray-300 text-gray-500"
                    />
                    <button
                        onClick={handle_login}
                        className="bg-blue-600 text-white rounded-lg p-2 border border-gray-200 w-2/3 md:w-1/2"
                    >
                        {button_content}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Login_page;
