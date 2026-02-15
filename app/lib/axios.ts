import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001", // NestJS URL
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
