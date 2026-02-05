import axios from "axios";
import {store} from '../app/store.js'
import { logout } from "../features/auth/authSlice.js";


const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      
      store.dispatch(logout())
    }
    return Promise.reject(error);
  }
);

export default api;
