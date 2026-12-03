import express from "express";
import { addBlog , listBlog , removeBlog,updateBlog, singleBlog,likeBlog,addComment } from "../controllers/blogController.js";
import multer from "multer";

const blogRouter = express.Router();

// image store
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});

const upload = multer({ storage: storage });


blogRouter.post("/add", upload.single("image"), addBlog);
blogRouter.get("/list",listBlog);
blogRouter.post("/remove",removeBlog);
blogRouter.post("/update", upload.single("image"), updateBlog);

blogRouter.get("/single/:id", singleBlog);
blogRouter.post("/like", likeBlog);
blogRouter.post("/comment", addComment);

export default blogRouter;
