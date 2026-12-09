import axios from "axios";

// const api = axios.create({
//   baseURL: `${process.env.REACT_APP_API_URL || "https://chatbox-k5d5.onrender.com"}/api/v1`,
//   withCredentials: true,
// });

// const api = axios.create({
//   baseURL: `${process.env.REACT_APP_API_URL || "https://chatbox-k5d5.onrender.com"}/api/v1`,
//   withCredentials: true,
// });


import axios from "axios";

const api = axios.create({
  baseURL: "https://chatbox-k5d5.onrender.com/api/v1",
  withCredentials: true,
});


export default api;
