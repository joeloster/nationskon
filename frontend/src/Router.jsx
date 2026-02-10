import { BrowserRouter, Routes, Route } from "react-router-dom";

import User_main_page from "./pages/User_main_page";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<User_main_page />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
