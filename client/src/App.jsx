import { useState } from "react";
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    Link
} from "react-router-dom";
import "./App.css";
import Home from "./pages/Home.jsx";
import User from "./pages/Users.jsx";
import { IoIosHome,IoIosPeople } from "react-icons/io";
const sideTabs = ["Beranda", "Pengguna"];
const sideIcons = [IoIosHome,IoIosPeople];

function App() {
    const [isOpen, setIsOpen] = useState(false);

    function toggleNav() {
        setIsOpen((prev) => !prev);
    }

    return (
        <BrowserRouter>
            <div
                className={`sidebar ${isOpen ? "open" : "closed"}`}
                id="mySidebar"
            >
                <button
                    type="button"
                    className="iconNav"
                    onClick={toggleNav}
                >
                    {isOpen ? "×" : "☰"}
                </button>
                <div className="sidebar-content flex flex-col">
                    <div className="flex flex-col gap-2">
                        {sideTabs.map((sidetab, index) => {
                            const Icon = sideIcons[index];

                            return (
                                <Link
                                    key={sidetab}
                                    to={index === 0 ? "/" : "/users"}
                                    onClick={() => setIsOpen(false)}
                                    className="sidebar-link flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                                >
                                    <Icon
                                        className="w-5 h-5 shrink-0"
                                        aria-hidden="true"
                                    />
                                    <span className="sidebar-text text-sm font-medium">
                                        {sidetab}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
            <div
                id="main"
                className={isOpen ? "main-open" : "main-closed"}
            >
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/users" element={<User />} />
                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;