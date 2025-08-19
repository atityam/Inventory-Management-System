import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import SupplierPage from "./pages/SupplierPage.jsx";
import AddEditSupplierPage from "./pages/AddEditSupplierPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import AddEditProductPage from "./pages/AddEditProductPage.jsx";
import PurchasePage from "./pages/PurchasePage.jsx";
import SellPage from "./pages/SellPage.jsx";
import TransactionsPage from "./pages/TransactionsPage.jsx";
import TransactionDetailsPage from "./pages/TransactionDetailsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ApiService from "./service/ApiService.js";
import ManageClientPage from "./pages/ManageClientPage.jsx";
import AddEditClientPage from "./pages/AddEditClientPage.jsx";
import ManageEmployeePage from "./pages/ManageEmployeePage.jsx";
import AddEditEmployeePage from "./pages/AddEditEmployeePage.jsx";
import ManageProjectPage from "./pages/ManageProjectPage.jsx";
import AddEditProjectPage from "./pages/AddEditProjectPage.jsx";



const ProtectedRoute = ({ element: Component }) => {
    const location = useLocation();

    return ApiService.isAuthenticated() ? (
        <Component />
    ) : (
        <Navigate to="/login" replace state={{ from: location }} />
    );
};

const AdminRoute = ({ element: Component }) => {
    const location = useLocation();

    return ApiService.isAdmin() ? (
        <Component />
    ) : (
        <Navigate to="/login" replace state={{ from: location }} />
    );
};


// ====================================================================
// MAIN APP COMPONENT WITH ROUTING
// ====================================================================
export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/register" element={<RegisterPage/>}/>
                <Route path="/login" element={<LoginPage/>}/>

                {/* ADMIN ROUTES */}
                <Route path="/category" element={<AdminRoute element={CategoryPage}/>}/>
                <Route path="/supplier" element={<AdminRoute element={SupplierPage}/>}/>
                <Route path="/add-supplier" element={<AdminRoute element={AddEditSupplierPage}/>}/>
                <Route path="/edit-supplier/:supplierId" element={<AdminRoute element={AddEditSupplierPage}/>}/>
                <Route path="/product" element={<AdminRoute element={ProductPage}/>}/>
                <Route path="/add-product" element={<AdminRoute element={AddEditProductPage}/>}/>
                <Route path="/edit-product/:productId" element={<AdminRoute element={AddEditProductPage}/>}/>

                {/* NEW ADMIN ROUTES */}
                <Route path="/manage-client" element={<AdminRoute element={ManageClientPage}/>}/>
                <Route path="/add-client" element={<AdminRoute element={AddEditClientPage}/>}/>
                <Route path="/edit-client/:clientId" element={<AdminRoute element={AddEditClientPage}/>}/>

                <Route path="/manage-employee" element={<AdminRoute element={ManageEmployeePage}/>}/>
                <Route path="/add-employee" element={<AdminRoute element={AddEditEmployeePage}/>}/>
                <Route path="/edit-employee/:employeeId" element={<AdminRoute element={AddEditEmployeePage}/>}/>

                <Route path="/manage-project" element={<AdminRoute element={ManageProjectPage}/>}/>
                <Route path="/add-project" element={<AdminRoute element={AddEditProjectPage}/>}/>
                <Route path="/edit-project/:projectId" element={<AdminRoute element={AddEditProjectPage}/>}/>

                {/* ADMIN AND MANAGERS ROUTES */}
                <Route path="/purchase" element={<ProtectedRoute element={PurchasePage}/>}/>
                <Route path="/sell" element={<ProtectedRoute element={SellPage}/>}/>
                <Route path="/transaction" element={<ProtectedRoute element={TransactionsPage}/>}/>
                <Route path="/transaction/:transactionId" element={<ProtectedRoute element={TransactionDetailsPage}/>}/>
                <Route path="/profile" element={<ProtectedRoute element={ProfilePage}/>}/>
                <Route path="/dashboard" element={<ProtectedRoute element={DashboardPage}/>}/>
                
                {/* Fallback route for unmatched paths */}
                <Route path="*" element={<LoginPage/>}/>
            </Routes>
        </Router>
    );
}
