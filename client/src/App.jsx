import { useState } from "react";
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import "./App.css";
import Home from "./pages/Home.jsx";
import User from "./pages/Users.jsx";

function App() {
    const [isOpen, setIsOpen] = useState(false);

    function toggleNav() {
        setIsOpen((prev) => !prev);
    }

    return (
        <BrowserRouter>
            <div className={`sidebar ${isOpen ? "open" : "closed"}`} id="mySidebar">
                <button
                    type="button"
                    className="iconNav"
                    onClick={toggleNav}
                >
                    {isOpen ? "×" : "☰"}
                </button>
                <div className="sidebar-content">
                    <a href="/Home">Hotel</a>
                    <a href="#">Pesawat</a>
                    <a href="#">Pesanan</a>
                    <a href="/users">Pengguna</a>
                </div>
            </div>

            <div
                id="main"
                className={isOpen ? "main-open" : "main-closed"}
            >
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<User />} />
            <Route path="*" element={<Navigate to="/" replace />}/>
            </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;