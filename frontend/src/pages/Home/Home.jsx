import React, { useEffect, useState } from "react";
import axios from "axios";
import BlogSection from "../../components/BlogSection/BlogSection";

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  const fetchBlog = async () => {
    try {
      // const response = await axios.get("http://localhost:4000/api/blog/list");
      const response = await axios.get("https://blog-website-backend-1eyz.onrender.com/api/blog/list");

      if (response.data.success) {
        setBlogs(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  return (
    <>
      <div className="container mt-5">
        {blogs.map((item) => (
          <BlogSection key={item._id} blog={item} />
        ))}
      </div>
    </>
  );
};

export default Home;
