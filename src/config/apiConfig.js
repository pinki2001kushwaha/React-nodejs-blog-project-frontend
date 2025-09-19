export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const getHeaders = (isMultipart = false, additionalHeaders = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...additionalHeaders,
  };

  if (!isMultipart) {
    headers["Content-Type"] = "application/json";
  }

  return headers;
};
