import api from "../api/axios";

export const createGuest = async () => {

    const res = await api.post("/guest/create");

    return res.data;

};