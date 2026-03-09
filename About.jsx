import "../styles/about.css";
import photo from "../assets/user-original.png";

export default function About() {

    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section id="about" className="about">

            <div className="about-container">

                <div className="about-content">

                    <div className="left-content">
                        <h1>
                            Hi, I'm <span className="highlight">Krishnakumarprabha</span>
                        </h1>

                        <p className="role">Passionate Learner</p>

                        <p className="abt">
                        I am a technology enthusiast with a strong curiosity for exploring new ideas and technologies. I enjoy learning how things work behind the scenes and using that knowledge to build purposeful applications. I value creativity, continuous growth, and problem-solving, and I my goal is to shape ideas into useful digital experiences.
                        </p>

                        <div className="about-buttons">
                            <button 
                                className="btn-primary"
                                onClick={() => scrollToSection("projects")}
                            >
                                View Projects
                            </button>

                            <button 
                                className="btn-secondary"
                                onClick={() => scrollToSection("contact")}
                            >
                                Let's Collaborate
                            </button>
                        </div>
                    </div>

                    <div className="right-content">
                        <div className="image-wrapper">
                            <img src={photo} alt="Profile" />
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
}