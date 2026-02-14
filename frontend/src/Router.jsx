import { BrowserRouter, Routes, Route } from "react-router-dom";

import { User_page_context_provider } from "./User_page_context";
import Layout from "./components/Layout";
import User_header from "./components/User_header";
import User_page from "./pages/User_page";
import Admin_page from "./pages/Admin_page";
import Admin_header from "./components/Admin_header";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <User_page_context_provider>
                            <Layout header={<User_header />} main={<User_page />} />
                        </User_page_context_provider>
                    }
                />
                <Route path="/admin" element={<Layout header={<Admin_header />} main={<Admin_page />} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
