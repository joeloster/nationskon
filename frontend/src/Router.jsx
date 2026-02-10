import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import User_header from "./components/User_header";
import User_main_page from "./pages/User_main_page";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout header={<User_header />} main={<User_main_page />} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
