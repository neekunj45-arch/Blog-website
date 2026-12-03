import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import AddBlog from "./pages/AddBlog/AddBlog";
import { Routes, Route } from "react-router-dom";
import ViewBlog from "./pages/ViewBlog/ViewBLog";
import UpdateBlog from "./pages/UpdateBlog/UpdateBlog";

function App() {
  return (
    <>
      <Navbar />

      <div className="admin-wrapper">
        <aside>
          <Sidebar />
        </aside>

        <main className="admin-main">
          <Routes>
          <Route path="/" element={<AddBlog />} />
            <Route path="/add" element={<AddBlog />} />
            <Route path="/view" element={<ViewBlog />} />
            <Route path="/update-blog/:id" element={<UpdateBlog />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
