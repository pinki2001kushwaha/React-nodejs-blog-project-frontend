import React, { useState } from "react";
import "../../styles/Dashboard.css";
import { FiHome, FiUser, FiSettings, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { Link, Outlet, useNavigate } from "react-router-dom";  
import useAuth from "../../hook/useAuth";
import { toast } from "react-toastify"; 
import Footer from "../../components/footer/Footer";

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();  
  const navigate = useNavigate(); 

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login"); 
  };

  return (
    <div className="dashboard-page">

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="logo">MyApp</h2>
          <button className="close-btn" onClick={() => setOpen(false)}>
            <FiX />
          </button>
        </div>

        <nav className="menu">
 
          <Link to="/dashboard/blog">
            <FiUser /> Blog
          </Link>
   
        </nav>

      </aside>

<div className="main">
  {/* Navbar */}
  <header className="navbar">
    <button className="menu-btn" onClick={() => setOpen(true)}>
      <FiMenu />
    </button>
    <h3>Dashboard</h3>
   <button className="logout" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
  </header>

  <div className="main-content">
    <Outlet />
  </div>
</div>

    
    </div>
  );
}
