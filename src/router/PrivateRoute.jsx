import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {



    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('isAuthenticated'));

    useEffect(() => {
        const handleStorageChange = () => {
            setIsAuthenticated(!!localStorage.getItem('isAuthenticated'));
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }
    return children;




}

export default PrivateRoute;