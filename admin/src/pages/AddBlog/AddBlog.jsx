
import React, { useState } from "react";
import './AddBlog.css';
import axios from "axios";

const AddBlog = () => {

  // const url = "http://localhost:4000";
  const url = "https://blog-website-backend-1eyz.onrender.com";

  const [image, setImage] = useState(null);

  const [data, setData] = useState({
    title: "",
    description: "",
  });

  // Handle title and description
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData(data => ({
      ...data,
      [name]: value
    }));
  };

  // Handle image selection
  const handleFile = (e) => {
    setImage(e.target.files[0]);
  };

  // Submit blog
  const onSubmitHandler = async (event) => {
    event.preventDefault();

    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("image", image);

    try {
      const response = await axios.post(
        `${url}/api/blog/add`,
        formData
      );

      if (response.data.success) {

        alert("Blog added successfully!");

        setData({
          title: "",
          description: "",
        });

        setImage(null);

        document.getElementById("image").value = "";

      } else {
        alert(response.data.message || "Failed to add blog");
      }

    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="add-blog">
      <div className="add-blog-card">

        <h3>Add Blog</h3>

        <form onSubmit={onSubmitHandler}>

          <label className="mt-3">Image</label>
          <input
            type="file"
            id="image"
            onChange={handleFile}
            className="form-control"
            accept="image/*"
            required
          />

          <label className="mt-3">Title</label>
          <input
            type="text"
            name="title"
            className="form-control"
            onChange={onChangeHandler}
            value={data.title}
            required
          />

          <label className="mt-3">Description</label>
          <textarea
            className="form-control"
            name="description"
            rows="4"
            onChange={onChangeHandler}
            value={data.description}
            required
          />

          <button type="submit" className="btn btn-primary mt-3">
            Add Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;