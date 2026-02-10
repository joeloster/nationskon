import Header from "./Header";
import Router from "../Router";

function Layout() {
    return (
        // h-svh
        <div className="relative h-screen">
            <Header />
            <div className="h-full">
                <Router />
            </div>
        </div>
    );
}

export default Layout;
