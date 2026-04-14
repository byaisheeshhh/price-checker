import { useEffect, useState } from "react";
import axios from "axios";

export default function ApiPractice() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    document.title = "API Functionality";

    setPosts([
      {
        id: 1,
        title: "Smart Budget Planning",
        body: "Managing your expenses properly helps you save money and avoid unnecessary financial stress."
      },
      {
        id: 2,
        title: "Healthy Study Habits",
        body: "Consistent study routines improve focus, productivity, and long-term learning retention."
      }
    ]);
  }, []);

  
  const handleSubmit = async () => {
    if (!form.title || !form.body) {
      setError("Please fill all fields");
      return;
    }

    try {
      setError("");
      setStatus(editId ? "Updating..." : "Adding...");

      if (editId) {
    
        setPosts(posts.map(p =>
          p.id === editId ? { ...p, ...form } : p
        ));
        setStatus("Updated successfully!");
        setEditId(null);
      } else {
        
        const newPost = {
          id: Date.now(),
          ...form
        };
        setPosts([newPost, ...posts]);
        setStatus("Post added!");
      }

      setForm({ title: "", body: "" });

      setTimeout(() => setStatus(""), 2000);

    } catch {
      setError("Something went wrong");
    }
  };

  const handleDelete = (id) => {
    setStatus("Deleting...");
    setPosts(posts.filter(p => p.id !== id));
    setTimeout(() => setStatus(""), 1500);
  };

  
  const handleEdit = (post) => {
    setForm({ title: post.title, body: post.body });
    setEditId(post.id);
    setStatus("Editing post...");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>API Practice</h1>

        {status && <p>{status}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

       
        <h3>{editId ? "Edit Post" : "Create Post"}</h3>

        <input
          placeholder="Enter title..."
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          placeholder="Enter description..."
          value={form.body}
          onChange={(e) =>
            setForm({ ...form, body: e.target.value })
          }
        />

        <button onClick={handleSubmit}>
          {editId ? "Update" : "Add Post"}
        </button>

        {editId && (
          <button onClick={() => {
            setEditId(null);
            setForm({ title: "", body: "" });
          }}>
            Cancel
          </button>
        )}

        <h3 style={{ marginTop: "20px" }}>Posts</h3>

        {posts.map((p) => (
          <div key={p.id} className="card" style={{ marginTop: "10px" }}>
            <h4>{p.title}</h4>
            <p>{p.body}</p>

            <button onClick={() => handleEdit(p)}>Edit</button>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}