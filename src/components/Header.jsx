import "./Header.css";
import { useState } from "react";

function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="header">
            <img src="src/pictur/Picsart_26-03-30_12-59-07-531 1.png" alt="logo" />

            <button className="burger" onClick={() => setIsOpen(!isOpen)}>
                ☰
            </button>

            <nav className={isOpen ? "nav open" : "nav"}>
                <a href="#Home">Home</a>
                <a href="#About">About</a>
                <a href="#Board">Board</a>
                <a href="#Team">Team</a>
                <a href="#Events">Events</a>
                <a href="#Statistics">Statistics</a>
                <a href="#Projects">Projects</a>
                <a href="#FAQ">FAQ</a>
            </nav>
        </div>
    );
}

export default Header;