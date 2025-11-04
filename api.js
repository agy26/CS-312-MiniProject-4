import axios from "axios";
export const API = axios.create({
  baseURL: "http://localhost:8000/api",
});
const response = await fetch('http://localhost:5000/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
});
