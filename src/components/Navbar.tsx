import { useEffect, useState } from "react";
import { WiDaySunny, WiMoonAltWaningCrescent4 } from "react-icons/wi";

import { TOPICS } from "../types/Topics";

import "../css/Navbar.css";

type Theme = "light" | "dark";

export default function Navbar() {
    const [expanded, setExpanded] = useState(false);
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem("theme");
        return saved === "light" ? "light" : "dark";
    });

    const closeNavbar = () => setExpanded(false);

    const toggleTheme = () => {
        setTheme((current) => current === "dark" ? "light" : "dark");
    };

    useEffect(() => {
        // modify bootstrap
        document.documentElement.setAttribute("data-bs-theme", theme);
        document.documentElement.setAttribute("data-theme", theme);

        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <nav className={`navbar navbar-expand-lg navbar-${theme} bg-${theme} shadow-sm`}>
            <div className="container">
                {/* Mobile toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-controls="navbarContent"
                    aria-expanded={expanded}
                    aria-label="Toggle navigation"
                    onClick={() => setExpanded(!expanded)}
                >
                    <span className="navbar-toggler-icon" />
                </button>

                {/* Navigation links */}
                <div
                    className={`collapse navbar-collapse ${
                        expanded ? "show" : ""
                    }`}
                    id="navbarContent"
                >
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link" href="/" onClick={closeNavbar}>
                                Home
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#about" onClick={closeNavbar}>
                                About
                            </a>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#topics"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Topics
                            </a>

                            <ul className="dropdown-menu">
                                {TOPICS.map((topic) => (
                                    <li key={topic.query}>
                                        <a
                                            className="dropdown-item"
                                            href={`?topic=${topic.query}`}
                                            onClick={closeNavbar}
                                        >
                                            {topic.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    </ul>

                    {/* Sliding theme toggle */}
                    <button
                        type="button"
                        className={`theme-toggle ${theme}`}
                        onClick={toggleTheme}
                        role="switch"
                        aria-checked={theme === "dark"}
                        aria-label="Toggle dark mode"
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        <span className="theme-toggle-icon sun">
                            <WiDaySunny color={theme === "dark" ? "#FFD43B" : ""} />
                        </span>
                        <span className="theme-toggle-icon moon">
                            <WiMoonAltWaningCrescent4 color={theme === "dark" ? "" : "#3557dd"} />
                        </span>
                        <span className="theme-toggle-slider" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
