import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

import get_verification from "./api/gets/get_verification.js";

function Protected_routes({ children }) {
    const [auth, set_auth] = useState(null);

    useEffect(() => {
        get_verification()
            .then((ok) => set_auth(ok))
            .catch(() => set_auth(false));
    }, []);

    if (auth === null) return null;

    return auth ? children : <Navigate to="/login" replace />;
}

export default Protected_routes;
