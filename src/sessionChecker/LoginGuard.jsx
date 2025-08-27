import { Navigate } from "react-router-dom";

const LoginGuard = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("userData"));

    if (user) {
        return <Navigate to="/home" replace />;
    }

    return children;
};

export default LoginGuard;
