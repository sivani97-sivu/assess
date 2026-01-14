import { useState, useEffect } from "react";
import axios from "axios";

function SingleBlog() {
  const [blogs, setBlogs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ title: "", content: "", author: "" });

  const BASE_URL = "http://localhost:3001";

  // ------------------- GET BLOGS -------------------
  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/get`);
      setBlogs(res.data);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // ------------------- ADD BLOG -------------------
  const handleAdd = async () => {
    if (!formData.title || !formData.content) return alert("Title and content required");
    try {
      const res = await axios.post(`${BASE_URL}/add`, formData);
      setBlogs([...blogs, res.data.data]);
      setFormData({ title: "", content: "", author: "" });
    } catch (err) {
      console.error("Error adding blog:", err);
    }
  };

  // ------------------- DELETE BLOG -------------------
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${BASE_URL}/delete/${id}`);
      if (res.data.message === "Employee deleted") {
        setBlogs(blogs.filter(blog => blog._id !== id));
      }
    } catch (err) {
      console.error("Error deleting blog:", err);
    }
  };

  // ------------------- EDIT / UPDATE BLOG -------------------
  const startEdit = (blog) => {
    setEditId(blog._id);
    setFormData({ title: blog.title, content: blog.content, author: blog.author });
  };

  const handleUpdate = async () => {
    if (!formData.title || !formData.content) return alert("Title and content required");
    try {
      const res = await axios.put(`${BASE_URL}/update/${editId}`, formData);
      if (res.data.data) {
        setBlogs(blogs.map(blog => blog._id === editId ? res.data.data : blog));
        setEditId(null);
        setFormData({ title: "", content: "", author: "" });
      }
    } catch (err) {
      console.error("Error updating blog:", err);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Blog Management</h1>

      {/* --------- FORM --------- */}
      <div style={{ marginBottom: "30px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <input
          type="text"
          placeholder="Content"
          value={formData.content}
          onChange={e => setFormData({ ...formData, content: e.target.value })}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <input
          type="text"
          placeholder="Author"
          value={formData.author}
          onChange={e => setFormData({ ...formData, author: e.target.value })}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        {editId ? (
          <>
            <button onClick={handleUpdate} style={{ padding: "8px 16px", marginRight: "10px" }}>Update</button>
            <button onClick={() => { setEditId(null); setFormData({ title: "", content: "", author: "" }); }} style={{ padding: "8px 16px" }}>Cancel</button>
          </>
        ) : (
          <button onClick={handleAdd} style={{ padding: "8px 16px" }}>Add</button>
        )}
      </div>

      {/* --------- BLOG LIST --------- */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {blogs.map(blog => (
          <li key={blog._id} style={{ marginBottom: "15px", padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
            <div>
              <strong>{blog.title}</strong> ({blog.author})
            </div>
            <div style={{ margin: "8px 0" }}>{blog.content}</div>
            <button onClick={() => startEdit(blog)} style={{ marginRight: "10px", padding: "5px 10px" }}>Edit</button>
            <button onClick={() => handleDelete(blog._id)} style={{ padding: "5px 10px" }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SingleBlog;
