import { BrowserRouter, Routes, Route } from "react-router-dom";

import { User_page_context_provider } from "./contexts/User_page_context.jsx";
import { Admin_page_context_provider } from "./contexts/Admin_page_context.jsx";
import User_layout from "./components/user/User_layout.jsx";
import Admin_layout from "./components/admin/Admin_layout.jsx";
import User_header from "./components/user/User_header.jsx";
import Admin_header from "./components/admin/Admin_header.jsx";
import User_page from "./pages/User_page.jsx";
import Admin_page from "./pages/Admin_page.jsx";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <User_page_context_provider>
                            <User_layout header={<User_header />} main={<User_page />} />
                        </User_page_context_provider>
                    }
                />
                <Route
                    path="/admin"
                    element={
                        <Admin_page_context_provider>
                            <Admin_layout header={<Admin_header />} main={<Admin_page />} />
                        </Admin_page_context_provider>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
