import "../styles/portfolio.css";
import Header from "../components/Header";
import Home from "../components/Home";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Portfolio() {
    return (
        <div className="portfolio">
            <Header />
            <About />
            <Skills />
            <Projects />
            <Contact />
        </div>
    );
}