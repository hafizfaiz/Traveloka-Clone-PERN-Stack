import { useEffect, useState } from "react";
import { findAll } from "../api/userApi";

function User() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        findAll()
            .then(setUsers)
            .catch(console.error);
    }, []);

    return (
        <div>
            {users.map((user) => (
                <div key={user.id}>
                    {user.name} - {user.email}
                </div>
            ))}
        </div>
    );
}

export default User;