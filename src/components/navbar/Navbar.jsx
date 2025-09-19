import React, { Component } from "react";
import "../../styles/navbar.css";
import { Link, useLocation } from "react-router-dom";
import navkaar from "../../assets/no-data.jpg";

class Navbar extends Component {
  state = {
    clicked: false,
    showSubmenu: false,
  };

  handleClick = () => {
    this.setState({ clicked: !this.state.clicked });
  };

  toggleSubmenu = (visible) => {
    this.setState({ showSubmenu: visible });
  };

  render() {
    return (
      <div className="navbar-container">
        <nav>
          <a href="/" className="logo">
            <img src={navkaar} alt="logo" />
          </a>

          <div className="navbar-pages">
            <ul id="navbar" className={this.state.clicked ? "active" : ""}>
              <li
                className="menu-item-navbar"
                onMouseEnter={() => this.toggleSubmenu(true)}
                onMouseLeave={() => this.toggleSubmenu(false)}
              >
                <Link to="/">Dashboard</Link>
                {this.state.showSubmenu && (
                  <ul className="submenu">
                    <li>
                      <Link to="/coil-inventory">Coil Inventory</Link>
                    </li>
                    <li>
                      <Link to="/roll-inventory">Roll Inventory</Link>
                    </li>
                    <li>
                      <Link to="/scrap">Scrap</Link>
                    </li>
                    <li>
                      <Link to="/shortlist">Shortlist</Link>
                    </li>
                    <li>
                      <Link to="/jobOrderList">Job Order List</Link>
                    </li>
                    <li>
                      <Link to="/planned-slitting">Planned Slitting</Link>
                    </li>
                  </ul>
                )}
              </li>
              <CustomLink href="/slitting">Slitting</CustomLink>
              <CustomLink href="/cutting">Cutting</CustomLink>
              <CustomLink href="/packing">Packing</CustomLink>
              <CustomLink href="/scanner">Scan QR Code</CustomLink>
              {/* <CustomLink href="/demo">Demo</CustomLink> */}
            </ul>
          </div>

          <div id="mobile" onClick={this.handleClick}>
            <i
              id="bars"
              className={this.state.clicked ? "fas fa-times" : "fas fa-bars"}
            ></i>
          </div>
        </nav>
      </div>
    );
  }
}

function CustomLink({ href, children, ...props }) {
  const path = useLocation();

  return (
    <li className={path.pathname === href ? "active" : ""}>
      <Link to={href} {...props}>
        {children}
      </Link>
    </li>
  );
}

export default Navbar;
