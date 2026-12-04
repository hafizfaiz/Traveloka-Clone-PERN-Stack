import api from "./api.js";

export const findAll = async () => {
    const response = await api.get("/users");
    return response.data.data;
};

