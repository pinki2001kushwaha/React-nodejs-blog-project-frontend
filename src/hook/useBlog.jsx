import { useState, useEffect } from "react";
import blogService from "../services/blogServices";

export default function useBlog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await blogService.getAll();
      setBlogs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const createBlog = async (payload) => {
    setLoading(true);
    try {
      const newBlog = await blogService.create(payload);
      setBlogs((prev) => [...prev, newBlog]);
      return newBlog;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };


  const updateBlog = async (id, payload) => {
    setLoading(true);
    try {
      const updatedBlog = await blogService.update(id, payload);
      setBlogs((prev) =>
        prev.map((b) => (b._id === id ? { ...b, ...updatedBlog } : b)) // ✅ _id check
      );
      return updatedBlog;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

 
  const deleteBlog = async (id) => {
    setLoading(true);
    try {
      await blogService.remove(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id)); // ✅ _id check
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return { blogs, loading, error, fetchBlogs, createBlog, updateBlog, deleteBlog };
}
