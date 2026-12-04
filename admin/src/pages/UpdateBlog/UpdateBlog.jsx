
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./UpdateBlog.css";

const UpdateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // const url = "http://localhost:4000";
  const url = "https://blog-website-backend-1eyz.onrender.com";
  const [blog, setBlog] = useState({
    title: "",
    description: "",
    image: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // fetch blog
  useEffect(() => {
    axios
      .get(`${url}/api/blog/list`)
      .then((res) => {
        const selectedBlog = res.data.data.find(
          (item) => item._id === id
        );

        if (selectedBlog) {
          setBlog(selectedBlog);
        } else {
          alert("Blog not found");
          navigate("/view");
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  // text change
  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  // image change
  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("id", id);
    formData.append("title", blog.title);
    formData.append("description", blog.description);

    // image optional
    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await axios.post(
        `${url}/api/blog/update`,
        formData
      );

      if (response.data.success) {
        alert("Blog Updated Successfully");
        navigate("/view");
      } else {
        alert(response.data.message || "Blog update failed");
      }

    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="update-wrapper">
      <div className="update-card">

        <h2 className="title">Update Blog</h2>

        <form onSubmit={handleSubmit}>

          <div className="image-section">

            {blog.image && !preview && (
              <div className="img-box">
                <p>Current Image</p>
                <img
                  src={`${url}/images/${blog.image}`}
                  alt="current"
                />
              </div>
            )}

            {preview && (
              <div className="img-box">
                <p>New Preview</p>
                <img src={preview} alt="preview" />
              </div>
            )}

          </div>

          <label>Change Image (optional)</label>
          <input
            type="file"
            onChange={handleImage}
            className="form-control"
            accept="image/*"
          />

          <label>Title</label>
          <input
            type="text"
            name="title"
            value={blog.title || ""}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={blog.description || ""}
            onChange={handleChange}
            rows="4"
            required
          />

          <button type="submit" className="btn btn-warning">
            Update Blog
          </button>

        </form>
      </div>
    </div>
  );
};

export default UpdateBlog;
