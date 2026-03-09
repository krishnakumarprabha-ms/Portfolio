import "../styles/contact.css";
import { useState } from "react";
import github from "../assets/github1.png";
import linkedin from "../assets/linkedin.webp";
import codewar from "../assets/codewar.png";
import mail from "../assets/mail5.avif";

export default function Contact() {
    const [showEmail, setShowEmail] = useState(false);

    return (
        <section id="contact" className="contact">
            <h2>Let's Collaborate</h2>
            <br />

            <div className="linkArea">

                {/* Mail + Employee ID */}
                <div className="infoArea">
                    <div className="mail" onClick={() => setShowEmail(true)}>
                        <p className="email-text">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2 8 5 8-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>krishna.ms@zohocorp.com
                        </p>
                    </div>

                    <div className="empid">
                        <p className="empId-text">
                            <span>Employee ID:</span> ZSTTK420/25
                        </p>
                    </div>
                </div>

                {/* Social Links */}
                <div className="socialArea">
                    <a href="https://github.com/krishnakumarprabha-ms" target="_blank">
                        <div className="links">
                            <img src={github} alt="" height="50px" width="50px" />
                        </div>
                    </a>

                    <a href="https://www.linkedin.com/in/krishnakumarprabha-m-s-681279309/" target="_blank">
                        <div className="links">
                            <img src={linkedin} alt="" height="50px" width="50px" />
                        </div>
                    </a>

                    <a href="https://www.codewars.com/users/Krishnakumarprabha" target="_blank">
                        <div className="links">
                            <img src={codewar} alt="" height="50px" width="50px" />
                        </div>
                    </a>
                </div>

            </div>
        </section>
    );
}