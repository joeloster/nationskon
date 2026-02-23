import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";

function Protected_routes({ children }) {
    // sätt rätt token
    const token = Cookies.get("token");
    return token ? children : <Navigate to="/login" replace />;
}

export default Protected_routes;
