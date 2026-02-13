import { BrowserRouter, Routes, Route } from "react-router-dom";

import { User_page_context_provider } from "./User_page_context";
import Layout from "./components/Layout";
import User_header from "./components/User_header";
import User_main_page from "./pages/User_main_page";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <User_page_context_provider>
                            <Layout header={<User_header />} main={<User_main_page />} />{" "}
                        </User_page_context_provider>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
