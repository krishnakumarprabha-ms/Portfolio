import { useEffect, useState } from "react";
import "../styles/header.css";

export default function Header() {
    const [active, setActive] = useState(() => {
        return window.location.hash.replace("#", "") || "about";
    });

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                        window.history.replaceState(null, "", `#${entry.target.id}`);
                    }
                });
            },
            { threshold: 0.3 }
        );

        sections.forEach((sec) => observer.observe(sec));

        return () => {
            sections.forEach((sec) => observer.unobserve(sec));
        };
    }, []);

    const handleClick = (e, id) => {
        e.preventDefault();

        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }

        window.history.pushState(null, "", `#${id}`);
        setActive(id);
    };

    return (
        <header className="header">
            <div className="logo">Krishnakumarprabha</div>

            <nav className="navArea">
                <a
                    href="#about"
                    className={active === "about" ? "active" : ""}
                    onClick={(e) => handleClick(e, "about")}
                >
                    About
                </a>

                <a
                    href="#skills"
                    className={active === "skills" ? "active" : ""}
                    onClick={(e) => handleClick(e, "skills")}
                >
                    Skills
                </a>

                <a
                    href="#projects"
                    className={active === "projects" ? "active" : ""}
                    onClick={(e) => handleClick(e, "projects")}
                >
                    Projects
                </a>

                <a
                    href="#contact"
                    className={active === "contact" ? "active" : ""}
                    onClick={(e) => handleClick(e, "contact")}
                >
                    Contact
                </a>
            </nav>
        </header>
    );
}