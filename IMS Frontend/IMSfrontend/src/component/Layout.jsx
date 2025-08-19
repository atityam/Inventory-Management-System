// In Layout.jsx
import React from 'react';
import Sidebar from './Sidebar.jsx';

const Layout = ({ children }) => {
    return (
        <div className="d-flex">
            <Sidebar />
            <div className="main-content-area">
                {children}
            </div>
        </div>
    );
};

export default Layout;