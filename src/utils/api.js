import axios from "axios";

const api = axios.create({
  baseURL: "https://pixel-classes.onrender.com/api",
  withCredentials: true, // This is crucial for sending HttpOnly cookies
});

export default api;