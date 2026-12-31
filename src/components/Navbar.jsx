
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", id: "Home" },
        { name: "About", id: "About" },
        { name: "Skills", id: "Skills" },
        { name: "Education", id: "Education" },
        { name: "Projects", id: "Projects" },
        { name: "Contact", id: "Contact" }
    ];

    // Close menu when Escape is pressed
    useEffect(() => {

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };

    }, []);

    // Prevent background scrolling when menu is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };

    }, [isOpen]);

    return (
        <header className="header">

            <a
                href="#Home"
                className="logo"
                onClick={() => setIsOpen(false)}
            >
                Portfolio<span>.</span>
            </a>

            <button
                className={`menu-toggle ${isOpen ? "active" : ""}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isOpen}
                aria-controls="navbar"
            >
                {isOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

            {isOpen && (
                <div
                    className="nav-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <nav
                className={`navbar ${isOpen ? "active" : ""}`}
                id="navbar"
            >

                {navLinks.map((link) => (

                    <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={() => setIsOpen(false)}
                    >
                        {link.name}
                    </a>

                ))}

            </nav>

        </header>
    );
}

export default Navbar;
