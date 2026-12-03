import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./BlogDetails.css";

const BlogDetails = () => {

  const { id } = useParams();
  // const url = "http://localhost:4000";
   const url = "https://blog-website-backend-1eyz.onrender.com"
  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState("");

  // Get blog details
  const fetchBlog = async () => {
    try {
      const response = await axios.get(
        `${url}/api/blog/single/${id}`
      );

      if (response.data.success) {
        setBlog(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  // Like blog
  const handleLike = async () => {
    try {
      const response = await axios.post(
        `${url}/api/blog/like`,
        { id: id }
      );

      if (response.data.success) {
        setBlog(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Add comment
  const handleComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      const response = await axios.post(
        `${url}/api/blog/comment`,
        {
          id: id,
          comment: comment
        }
      );

      if (response.data.success) {
        setBlog(response.data.data);
        setComment("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (!blog) {
    return <h3 className="loading">Loading...</h3>;
  }

  return (
    <div className="blog-details">

      <img
        src={`${url}/images/${blog.image}`}
        alt={blog.title}
        className="blog-details-image"
      />

      <h1>{blog.title}</h1>

      <p className="blog-description">
        {blog.description}
      </p>

      <button className="like-btn" onClick={handleLike}>
      ❤️ Like ({blog.likes})
      </button>

      <hr />

      <h3>Comments</h3>

      <form onSubmit={handleComment}>
        <input
          type="text"
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button type="submit">
          Add Comment
        </button>
      </form>

      <div className="comments-list">
        {blog.comments.map((item, index) => (
          <p key={index}>{item.comment}</p>
        ))}
      </div>

    </div>
  );
};

export default BlogDetails;