import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:3000"
    : "https://ai-interview-agent-2-q7pi.onrender.com");

const api = axios.create({
  baseURL,
  withCredentials: true,
});

export default api;
