import "../styles/skills.css";
import htmlLogo from "../assets/html.png";
import cssLogo from "../assets/css1.png";
import jsLogo from "../assets/js.webp";
import scratchLogo from "../assets/scratch1.png";
import mysqlLogo from "../assets/mysql1.png";
import javaLogo from "../assets/java1.png";
import reactLogo from "../assets/react.svg";
import nodeLogo from "../assets/node3.png";
import protobuf from "../assets/protobuf1.png"

export default function Skills() {
    return (
        <section id="skills" className="skills">
            <div className="heading">
                <div className="line"></div>
                <h2>Skills</h2>
                <div className="line"></div>
            </div>
            <div className="skills-grid">
                <div className="skill-card">
                    <img src={htmlLogo} alt="" height="50px" width="50px" />
                    <br />
                    <br />
                    <h1>HTML</h1>
                </div>
                <div className="skill-card">
                    <img src={cssLogo} alt="" height="50px" width="70px" />
                    <br />
                    <br />
                    <h1>CSS</h1>
                </div>
                <div className="skill-card">
                    <img src={jsLogo} alt="" height="55px" width="55px" />
                    <br />
                    <br />
                    <h1>JavaScript</h1>
                </div>
                <div className="skill-card">
                    <img src={mysqlLogo} alt="" height="50px" width="85px" />
                    <br />
                    <br />
                    <h1>MySQL</h1>
                </div>
                <div className="skill-card">
                    <img src={javaLogo} alt="" height="50px" width="50px" />
                    <br />
                    <br />
                    <h1>Java</h1>
                </div>
                <div className="skill-card">
                    <img src={reactLogo} alt="" height="50px" width="50px" />
                    <br />
                    <br />
                    <h1>React</h1>
                </div>
                <div className="skill-card">
                    <img src={nodeLogo} alt="" height="50px" width="45px" />
                    <br />
                    <br />
                    <h1>Node JS</h1>
                </div>
                <div className="skill-card">
                    <img src={protobuf} alt="" height="50px" width="85px" />
                    <br />
                    <br />
                    <h1>Google Protobuf</h1>
                </div>
            </div>

        </section>
    )
}