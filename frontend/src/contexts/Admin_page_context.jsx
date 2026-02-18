import { createContext, useContext, useState } from "react";

const Admin_page_context = createContext();

export function Admin_page_context_provider({ children }) {
    const [active_event, set_active_event] = useState({});
    const [refresh, set_refresh] = useState(false);

    const refresher = () => set_refresh(!refresh);

    return (
        <Admin_page_context.Provider value={{ active_event, set_active_event, refresh, refresher }}>
            {children}
        </Admin_page_context.Provider>
    );
}

export function use_admin_page_context() {
    return useContext(Admin_page_context);
}
