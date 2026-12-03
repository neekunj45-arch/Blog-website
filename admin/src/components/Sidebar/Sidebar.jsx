
import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">

      <ul className="sidebar-menu">

        <li>
          <Link to="/add">Add Blog</Link>
        </li>

        <li>
          <Link to="/view">View Blog</Link>
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;
