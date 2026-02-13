import { createContext, useContext, useState } from "react";

const User_page_context = createContext();

export function User_page_context_provider({ children }) {
    const [view, set_view] = useState("list");

    return <User_page_context.Provider value={{ view, set_view }}>{children}</User_page_context.Provider>;
}

export function use_user_page_context() {
    return useContext(User_page_context);
}
