import axios from "axios";
import { API_BASE_URL, getHeaders } from "../config/apiConfig";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

// ✅ Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    if (!config.headers["Content-Type"]) {
      config.headers = {
        ...getHeaders(),
        ...config.headers,
      };
    }
    console.log("Final Headers:", config.headers);
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("API Error:", error);

    // ✅ Handle backend custom error format
    if (error.response?.data?.responseStatusList?.statusList?.[0]) {
      const statusObj = error.response.data.responseStatusList.statusList[0];
      return { error: statusObj.statusDesc || "Request failed" };
    }

    // ✅ Handle backend generic message
    if (error.response?.data?.message) {
      return { error: error.response.data.message };
    }

    // ✅ Handle common HTTP errors
    if (error.response) {
      switch (error.response.status) {
        case 400:
          return { error: "Bad request. Please check your input." };
        case 401:
          return { error: "Unauthorized. Please log in again." };
        case 403:
          return { error: "Forbidden. You don’t have access." };
        case 404:
          return { error: "Resource not found." };
        case 500:
          return { error: "Internal server error." };
        default:
          return { error: "Something went wrong. Please try again later." };
      }
    }

    // ✅ If no response
    if (error.request) {
      return { error: "No response from server. Please try again later." };
    }

    return { error: error.message || "Unexpected error" };
  }
);

export default apiClient;
