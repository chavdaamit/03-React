import axios from "axios";

const API = axios.create({
  baseURL: "https://node-js-3-766z.onrender.com/trips",
});

export default API;
