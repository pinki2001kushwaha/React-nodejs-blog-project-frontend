import React, { useState } from "react";
import "../../styles/Blog.css";
import useBlog from "../../hook/useBlog";
import { toast } from "react-toastify";

export default function Blog() {
  const { blogs, createBlog, updateBlog, deleteBlog } = useBlog();

  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [current, setCurrent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleOpenForm = (blog = null) => {
    setCurrent(blog);
    setPreview(
      blog?.image
        ? `${import.meta.env.VITE_API_BASE_URL.replace("/api", "")}/${blog.image}`
        : null
    );
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const file = form.image.files[0];

    if (!title) return toast.error("Title is required");
    if (!description) return toast.error("Description is required");
    if (!current && !file) return toast.error("Image is required");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (file) formData.append("image", file);

    try {
      if (current?._id) {
        await updateBlog(current._id, formData);
        toast.success("Blog updated successfully");
      } else {
        await createBlog(formData);
        toast.success("Blog created successfully");
      }
      setShowForm(false);
      setCurrent(null);
      setPreview(null);
    } catch (err) {
      toast.error(err.message || "Operation failed");
    }
  };

  const handleDeleteOpen = (id) => {
    setDeleteId(id);
    setShowDelete(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteBlog(deleteId);
      toast.success("Blog deleted");
      setShowDelete(false);
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
  };

  return (
    <div className="blog-page">
      <div className="blog-header">
        <h2>Blog Management</h2>
        <button className="btn-primary" onClick={() => handleOpenForm()}>
          + Add Blog
        </button>
      </div>

      <div className="blog-cards">
        {blogs.length === 0 ? (
          <p className="no-data">No Blogs Available</p>
        ) : (
          blogs.map((blog) => (
            <div className="blog-card" key={blog._id}>
              {blog.image ? (
                <img
                  src={`${import.meta.env.VITE_API_BASE_URL.replace("/api", "")}/${blog.image}`}
                  alt={blog.title}
                />
              ) : (
                <div className="placeholder">No Image</div>
              )}
              <div className="card-body">
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>
                <div className="actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleOpenForm(blog)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDeleteOpen(blog._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{current ? "Edit Blog" : "Add Blog"}</h3>
            <form onSubmit={handleSave}>
              <input
                type="text"
                name="title"
                defaultValue={current?.title || ""}
                placeholder="Title"
              />
              <textarea
                name="description"
                defaultValue={current?.description || ""}
                placeholder="Description"
                rows="4"
              ></textarea>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setPreview(URL.createObjectURL(file));
                }}
              />
              {preview && <img src={preview} alt="Preview" className="preview" />}

              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {current ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {showDelete && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Blog</h3>
            <p>Are you sure you want to delete this blog?</p>
            <div className="modal-actions">
              <button className="btn-delete" onClick={handleConfirmDelete}>
                Yes, Delete
              </button>
              <button
                className="btn-cancel"
                onClick={() => setShowDelete(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
