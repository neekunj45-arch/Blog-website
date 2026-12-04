import React, { useEffect, useState } from "react";
import "./ViewBlog.css";
import axios from "axios";
import { Link } from "react-router-dom";

const ViewBlog = () => {

  // const url = "http://localhost:4000"
  const url = "https://blog-website-backend-1eyz.onrender.com";
  
  const [blog, setBlog] = useState([])

  const fetchBlog = async () => {

    const response = await axios.get(`${url}/api/blog/list`);

    if(response.data.success) {
      setBlog(response.data.data)
    } 
    else {
      alert("error..")
    }
  }


  // remove blog

  const removeBlog = async (blogId) => {

    const response = await axios.post(`${url}/api/blog/remove`,{id:blogId});
    await fetchBlog();
    if (response.data.success) {
      alert("Blog deleted successfully..")
    }
    else {
      alert("error..");
    }
  }

  useEffect(() => {
    fetchBlog();
  }, []);

  return (
    <div className="view-blog">
      <div className="view-blog-card">
        <h3>View Blog</h3>
        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Image</th>
              <th scope="col">Description</th>
              <th scope="col">Action</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {blog.map((item,index)=>{
                return (
                  <tr key={item._id}>

                  <td>{item.title}</td>

                  <td>
                    <img
                      src={`${url}/images/${item.image}`}
                      alt={item.title}
                      width="100"
                    />
                  </td>

                  <td>{item.description}</td>

                  <td>
                  <Link to={`/update-blog/${item._id}`}>
                    <button className="btn-edit btn btn-warning">Edit</button>
                  </Link>
                  </td>

                  <td>
                    <button onClick={()=>removeBlog(item._id)} className="btn btn-danger">
                      Delete
                    </button>
                  </td>

                </tr>
                ) 
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewBlog;
