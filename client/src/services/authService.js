import axios from "axios"

const token = localStorage.getItem("token");

const response = await axios.post(
  "http://localhost:5000/api/scan/url",
  { url },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

const API = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    },
});

export const  registerUser = async (userData)=>{
    const response = await API.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async (credentials)=>{
    const response = await API.post("/auth/login",credentials);
    return response.data;
}