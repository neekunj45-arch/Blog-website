import blogModel from "../models/blogModel.js";
import fs from "fs";

// blog add
const addBlog = async (req, res) => {
  let image_filename = `${req.file.filename}`;

  const blog = new blogModel({
    title: req.body.title,
    description: req.body.description,
    image: image_filename,
  });

  try {
    await blog.save();
    res.json({ success: true, message: "blog added..." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// all blog list
const listBlog = async (req, res) => {
  try {
    const blogs = await blogModel.find({});
    res.json({ success: true, data: blogs });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// update blog

const updateBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.body.id);

    if (!blog) {
      return res.json({
        success: false,
        message: "Blog not found",
      });
    }

    // Image upload
    if (req.file) {
      // Delete old image
      if (blog.image) {
        fs.unlink(`uploads/${blog.image}`, () => {});
      }

      blog.image = req.file.filename;
    }

    // Update input fields
    blog.title = req.body.title;
    blog.description = req.body.description;

    await blog.save();

    res.json({
      success: true,
      message: "Blog updated successfully",
    });
  } catch (error) {
    console.log(error);

    res.json({
      success: false,
      message: "Error updating blog",
    });
  }
};

// remove blog

const removeBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.body.id);
    fs.unlink(`uploads/${blog.image}`, () => {});

    await blogModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "blog  removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// single blog details
const singleBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.params.id);

    res.json({ success: true, data: blog });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};





// like blog
const likeBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.body.id);

    blog.likes = blog.likes + 1;
    await blog.save();

    res.json({ success: true, data: blog });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

// add comment
const addComment = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.body.id);

    blog.comments.push({
      comment: req.body.comment,
    });

    await blog.save();

    res.json({ success: true, data: blog });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

export {
  addBlog,
  listBlog,
  removeBlog,
  updateBlog,
  singleBlog,
  likeBlog,
  addComment,
};