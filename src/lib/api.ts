import axios from "axios";

export const  client  = axios.create({
    baseURL: "http://localhost:4002",
    withCredentials: true
})