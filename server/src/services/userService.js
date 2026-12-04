const API_URL = import.meta.env.VITE_API_URL;

export const findAll = async () => {
    const response = await fetch(`${API_URL}/users`);

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    return response.json();
};