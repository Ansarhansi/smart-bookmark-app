import axios from "axios";

const API = axios.create({
  baseURL: "https://smart-bookmark-app-51cj.onrender.com/api/bookmarks",
});

export default API;
