import { useState } from "react";
import "../styles/projects.css";

import pingpong from "../assets/pingpong.png";
import kinder from "../assets/kinderLogo.png";
import ticket from "../assets/screenshot3.png";
import smartDrive from "../assets/screenshot2.png";
import parathesis from "../assets/screenshot1.png";
import planets from "../assets/screenshot5.png";
import calculator from "../assets/screenshot4.png";
import rockpaper from "../assets/rockPaper1.png";
import age from "../assets/screenshot6.png";
import day from "../assets/dayFinder.png";
import shape from "../assets/interactive.webp";
import email from "../assets/emailValidator1.png";

export default function Projects() {

    const [filter, setFilter] = useState("all");

    const projects = [
        {
            title: "SmartDrive",
            category: ["react", "java"],
            type: "groupProject",
            img: smartDrive,
            desc: "A file management system for efficiently storing and organizing files.",
            links: [
                { name: "Frontend Code", url: "https://github.com/Prince-Rajadurai/WorkDriveFrontend" },
                { name: "Backend Code", url: "https://github.com/Prince-Rajadurai/WorkDrive_BackEnd" }
            ]
        },
        {
            title: "Parentheses Validator",
            category: "java",
            img: parathesis,
            desc: "A validator to check whether parentheses are balanced.",
            tag: "Java",
            links: [
                { name: "View Code", url: "https://github.com/krishnakumarprabha-ms/Java_Collection_Implementation-Stack-" }
            ]
        },
        {
            title: "Support Ticket Management",
            category: "java",
            img: ticket,
            desc: "A support ticket management system developed using Java to handle and track support requests.",
            tag: "Java",
            links: [
                { name: "View Code", url: "https://github.com/krishnakumarprabha-ms/Ticket_Management_System_-Java_Console_Based-" }
            ]
        },
        {
            title: "Calculator",
            category: "nodejs",
            img: calculator,
            desc: "A basic calculator application developed using Node.js to perform arithmetic operations.",
            tag: "Node JS",
            links: [
                { name: "View Code", url: "https://github.com/krishnakumarprabha-ms/Calculator" }
            ]
        },
        {
            title: "Planets Fact",
            category: "nodejs",
            img: planets,
            desc: "A website built with Node.js that provides information and facts about planets.",
            tag: "Node JS",
            links: [
                { name: "View Code", url: "https://github.com/krishnakumarprabha-ms/Planets_Fact_EJS_Express" }
            ]
        },
        {
            title: "Age Calculator",
            category: "htmlcss",
            img: age,
            desc: "A webpage that calculates your age and shows the number of days until or since you turned 18.",
            tag: "HTML / CSS",
            links: [
                { name: "View Code", url: "https://github.com/krishnakumarprabha-ms/AgeCalculator" }
            ]
        },
        {
            title: "Email Validator",
            category: "js",
            img: email,
            desc: "A webpage that validates whether a given email ID is correct.",
            tag: "JavaScript",
            links: [
                { name: "View Code", url: "https://github.com/krishnakumarprabha-ms/Api" }
            ]
        },
        {
            title: "Rock Paper Scissor",
            category: "htmlcss",
            img: rockpaper,
            desc: "A basic Rock-Paper-Scissors game developed with HTML and CSS.",
            tag: "HTML / CSS",
            links: [
                { name: "Live Demo", url: "https://rockpaperscissortest.netlify.app/" }
            ]
        },
        {
            title: "Kinder",
            category: ["htmlcss", "js"],
            img: kinder,
            desc: "A replica of the Kinder webpage developed using HTML, CSS, and JavaScript.",
            tag: "HTML / CSS",
            links: [
                { name: "Live Demo", url: "https://kinderrecreation.netlify.app/" }
            ]
        },
        {
            title: "Shape Drawer",
            category: "scratch",
            img: shape,
            desc: "A Scratch project that lets users draw shapes like squares, rectangles, triangles, and circles.",
            tag: "Scratch",
            links: [
                { name: "Live Demo", url: "https://scratch.mit.edu/projects/1188813952" }
            ]
        },
        {
            title: "Day Finder",
            category: "scratch",
            img: day,
            desc: "A Scratch project that determines the day of the week based on a user-entered date.",
            tag: "Scratch",
            links: [
                { name: "Live Demo", url: "https://scratch.mit.edu/projects/1187705325" }
            ]
        },
        {
            title: "Ping Pong",
            category: "scratch",
            img: pingpong,
            desc: "A basic table tennis game developed using Scratch.",
            tag: "Scratch",
            links: [
                { name: "Live Demo", url: "https://scratch.mit.edu/projects/1190682230" }
            ]
        }
    ];

    const filteredProjects =
    filter === "all"
        ? projects
        : projects.filter((p) =>
            (Array.isArray(p.category) && p.category.includes(filter)) ||
            p.category === filter ||
            p.type === filter
        );

    return (
        <section id="projects" className="projects">
            <div className="project-container">
                <div className="headingContent">
                    <div className="lin"></div>
                    <h2>Projects</h2>
                    <div className="lin"></div>
                </div>

                <div className="filter-buttons">
                    <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
                    <button className={filter === "groupProject" ? "active" : ""} onClick={() => setFilter("groupProject")}>Group Project</button>
                    <button className={filter === "java" ? "active" : ""} onClick={() => setFilter("java")}>Java</button>
                    <button className={filter === "react" ? "active" : ""} onClick={() => setFilter("react")}>React</button>
                    <button className={filter === "nodejs" ? "active" : ""} onClick={() => setFilter("nodejs")}>Node JS</button>
                    <button className={filter === "js" ? "active" : ""} onClick={() => setFilter("js")}>JavaScript</button>
                    <button className={filter === "htmlcss" ? "active" : ""} onClick={() => setFilter("htmlcss")}>HTML/CSS</button>
                    <button className={filter === "scratch" ? "active" : ""} onClick={() => setFilter("scratch")}>Scratch</button>
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <div className="project-card" key={index}>

                            <div className="tags">
                                {Array.isArray(project.category)
                                    ? project.category.map((cat, i) => (
                                        <div key={i} className={cat}>
                                            {cat.toUpperCase()}
                                        </div>
                                    ))
                                    : <div className={project.category}>{project.tag}</div>}
                            </div>

                            <div className="imageArea">
                                <img src={project.img} alt={project.title} />
                            </div>

                            <div className="contentArea">
                                <h3>{project.title}</h3>
                                <p>{project.desc}</p>

                                <div className="linksArea">
                                    {project.links.map((l, i) => (
                                        <a
                                            key={i}
                                            href={l.url}
                                            className="view-btn"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {l.name}
                                        </a>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>

        </section>
    );

}