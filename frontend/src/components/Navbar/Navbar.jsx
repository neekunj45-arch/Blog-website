import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar md:navbar-expand bg-1 p-3 border-bottom">
      <div className="container-fluid">
        <h2>Blogger</h2>
        <button className="btn btn-primary"> Explore Blogs</button>
      </div>
    </nav>
  );
};

export default Navbar;
