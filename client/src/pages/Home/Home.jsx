import { useEffect, useState } from "react";
import api from "../../services/api";

function Home() {
    const [status, setStatus] = useState("Checking...");
    const [database, setDatabase] = useState("Checking...");

    useEffect(() => {
    const checkConnection = async () => {
        try {
            const response = await api.get("/health");
            setStatus(response.data.message);
            setDatabase(response.data.database);
        } catch (error) {
            console.error("Health check failed:", error);
            if (error.response?.data) {
                setStatus(error.response.data.message || "Backend running");
                setDatabase(error.response.data.database || "Disconnected");
            } else {
                setStatus("Backend connection failed");
                setDatabase("Disconnected");
            }
        }
    };

    checkConnection();
    }, []);

    return (
    <div>
        <header>
            <h1>My Simple React Home Page</h1>
        </header>
        <main>
            <p>Welcome to my simple React home page! This is a basic example of a React project.</p>
            <p>Backend: {status}</p>
            <p>Database: {database}</p>
        </main>
    </div>
    );
}

export default Home;