import { useState, useEffect } from "react";
import { load_nation } from "../misc/load_data.js";

function Admin_page() {
    const [nation, set_nation] = useState({});

    // useEffect(() => {
    //     load_nation(set_nation);
    // }, []);

    return (
        <div className="h-full w-full">
            {nation.name ? <p>{nation.name}</p> : <p>ingen nation</p>}
            <Dev_cookie_setter />
        </div>
    );
}

export default Admin_page;

function Dev_cookie_setter() {
    const set_dev_cookie = async () => {
        await fetch("http://localhost:3029/api/set_test_cookie/ec8c9fbc-b2d3-407c-a39d-8f17ddbd6ff1", {
            credentials: "include",
        });
        alert("Cookie set! Refresh page.");
    };

    return (
        <button onClick={set_dev_cookie} className="p-2 bg-gray-300">
            Set dev Cookie
        </button>
    );
}
