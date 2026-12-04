import React from "react";
import {Link } from "react-router-dom"

const BlogSection = ({ blog }) => {

  // const url = "http://localhost:4000";
  const url = "https://blog-website-backend-1eyz.onrender.com";

  return (
    <div className="card mb-4">

      <img
        src={`${url}/images/${blog.image}`}
        className="card-img-top"
        alt={blog.title}
        style={{ height: "300px", objectFit: "cover" }}
      />

      <div className="card-body">

        <h3 className="card-title">
          {blog.title}
        </h3>

        <p className="card-text">
          {blog.description}
        </p>

        <Link
          to={`/blog/${blog._id}`}
          className="btn btn-primary"
        >
          Read Blog
        </Link>

      </div>

    </div>
  );
};

export default BlogSection;