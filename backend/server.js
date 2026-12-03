import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import blogRouter from "./routes/blogRoute.js";

// app config

const app = express()
const port = 4000

//middleware
app.use(express.json())
app.use(cors())


// DB connection

connectDB();

// api endpoints
app.use("/api/blog",blogRouter)
app.use("/images", express.static("uploads"));



app.get("/", (req,res)=> {

    res.send("API working..");
})

app.listen(port, ()=> {
    console.log(`server running on http://localhost:${port}`);
})