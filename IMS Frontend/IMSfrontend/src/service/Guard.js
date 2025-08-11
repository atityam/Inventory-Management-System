import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import ApiService from "./ApiService";

export const ProtectedRoute = ({ element: Component }) => {
    const location = useLocation();
    
    // Corrected: Render the Component as a JSX element
    return ApiService.isAuthenticated() ? (
        <Component />
    ) : (
        <Navigate to="/login" replace state={{ from: location }} />
    );
};

export const AdminRoute = ({ element: Component }) => {
    const location = useLocation();

    // Corrected: Render the Component as a JSX element
    return ApiService.isAdmin() ? (
        <Component />
    ) : (
        <Navigate to="/login" replace state={{ from: location }} />
    );
};
