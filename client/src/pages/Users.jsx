import { useEffect, useState } from "react";
import { findAll } from "../api/userApi";

function User() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        findAll()
            .then(setUsers)
            .catch(() => {
                setError("Gagal mengambil data pengguna");
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Memuat pengguna...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>Daftar Pengguna</h1>
            {users.map((user) => (
                <div key={user.id}>
                    {user.name} - {user.email}
                </div>
            ))}
        </div>
    );
}

export default User;