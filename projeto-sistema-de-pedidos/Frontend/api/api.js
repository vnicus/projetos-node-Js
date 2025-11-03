import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:5000/pedido",
    headers: {
        "Content-Type": "application/json",
    }
});

export const all = () => api.get("/all");

export const create = (payload) => api.post("/create", payload);

export const deletePedido = (id) => api.delete(`/${id}`);

export const changeStatus = (id, data) => api.patch(`/${id}`, data);

export const filterStatus = (id, data) => api.get(`${id}`, data);

export default api;