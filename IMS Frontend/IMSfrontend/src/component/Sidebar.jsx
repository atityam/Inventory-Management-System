import React, { useState } from "react";
import { Link } from "react-router-dom";
import ApiService from "../service/ApiService.js";
import "../index.css";

const logout = () => {
  ApiService.logout();
};

const Sidebar = () => {
  const [isManageOpen, setIsManageOpen] = useState(false);
  const isAuth = ApiService.isAuthenticated();
  const isAdmin = ApiService.isAdmin();

  const toggleManageDropdown = () => {
    setIsManageOpen(!isManageOpen);
  };

  return (
    <>
      <style>
        {`
        .sidebar {
          background-color: #212529;
          color: #fff;
          height: 100vh;
          overflow-y: auto;
          padding: 1rem;
          position: fixed;
          top: 0;
          left: 0;
          width: 250px;
          z-index: 1000;
        }

        .sidebar .nav-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sidebar .nav-links li {
          margin-bottom: 1rem;
        }

        .sidebar .nav-links a {
          color: #fff;
          text-decoration: none;
          font-size: 1.1rem;
          display: block;
          padding: 0.5rem 1rem;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .sidebar .nav-links a:hover {
          background-color: #343a40;
        }

        .ims {
          text-align: center;
          margin-bottom: 2rem;
          font-size: 2rem;
          color: #ffc107;
        }
        
        .manage-menu {
          cursor: pointer;
        }

        .manage-dropdown {
          padding-left: 1rem;
          margin-top: 0.5rem;
          list-style: none;
        }

        .manage-dropdown a {
          font-size: 1rem;
          padding: 0.3rem 0;
        }
        
        .main-content-area {
          margin-left: 250px;
          padding: 2rem;
        }
        `}
      </style>
      <div className="sidebar">
        <h1 className="ims">IMS</h1>
        <ul className="nav-links">
          {isAuth && (
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          )}

          {isAuth && (
            <li>
              <Link to="/transaction">Transactions</Link>
            </li>
          )}

          {isAdmin && (
            <li>
              <Link to="/category">Category</Link>
            </li>
          )}

          {isAdmin && (
            <li>
              <Link to="/product">Product</Link>
            </li>
          )}

          {isAdmin && (
            <li>
              <Link to="/supplier">Supplier</Link>
            </li>
          )}


          {isAuth && (
            <li>
              <Link to="/purchase">Purchase</Link>
            </li>
          )}

          {isAuth && (
            <li>
              <Link to="/sell">Sell</Link>
            </li>
          )}

          {isAuth && (
            <li>
              <Link to="/profile">Profile</Link>
            </li>
          )}

          

          {isAuth && (
            <li>
              <Link onClick={logout} to="/login">
                Logout
              </Link>
            </li>
          )}
                    
          {/* New Admin Links with dropdown */}
          {isAdmin && (
            <li className="manage-menu" onClick={toggleManageDropdown}>
              <span>Manage ▼</span>
              {isManageOpen && (
                <ul className="manage-dropdown ">
                  <li>
                    <Link to="/manage-client">Manage Client</Link>
                  </li>
                  <li>
                    <Link to="/manage-employee">Manage Employee</Link>
                  </li>
                  <li>
                    <Link to="/manage-project">Manage Projects</Link>
                  </li>
                </ul>
              )}
            </li>
          )}
        </ul>
      </div>
      <div className="main-content-area">
      </div>
    </>
  );
};

export default Sidebar;
