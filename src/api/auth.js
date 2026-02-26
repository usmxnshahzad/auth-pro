import axios from "axios";

const BASE_URL = "http://localhost:5000/api"; // change port to match your backend

const api = {
  userRegister: async (formData) => {
    const res = await axios.post(`${BASE_URL}/user/register`, formData);
    return res.data;
  },

  userLogin: async (formData) => {
    const res = await axios.post(`${BASE_URL}/user/login`, formData);
    return res.data;
  },

  adminLogin: async (formData) => {
    const res = await axios.post(`${BASE_URL}/admin/login`, formData);
    return res.data;
  },
};

export default api;