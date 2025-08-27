import { Navigate } from "react-router-dom";

const SessionWrapper = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("userData"));

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default SessionWrapper;
