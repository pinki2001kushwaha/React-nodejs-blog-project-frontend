import apiClient from "./apiServices";
import { getHeaders } from "../config/apiConfig";

const blogService = {
  // ✅ Get all blogs
  getAll: async () => {
    const res = await apiClient.get("/blogs");
    if (res?.error) throw new Error(res.error);
    return res.data || [];
  },

  // ✅ Get single blog
  getById: async (id) => {
    const res = await apiClient.get(`/blogs/${id}`);
    if (res?.error) throw new Error(res.error);
    return res.data;
  },

  // ✅ Create blog (multipart)
  create: async (formData) => {
    const res = await apiClient.post("/blogs", formData, {
      headers: getHeaders(true), // multipart
    });
    if (res?.error) throw new Error(res.error);
    return res.data;
  },

  // ✅ Update blog (multipart)
  update: async (id, formData) => {
    const res = await apiClient.put(`/blogs/${id}`, formData, {
      headers: getHeaders(true), // multipart
    });
    if (res?.error) throw new Error(res.error);
    return res.data;
  },

  // ✅ Delete blog
  remove: async (id) => {
    const res = await apiClient.delete(`/blogs/${id}`);
    if (res?.error) throw new Error(res.error);
    return res.data;
  },
};

export default blogService;
