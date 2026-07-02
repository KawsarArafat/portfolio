import React from 'react'
import '../App.css'

const myInfo = () => {
    return (
        <section className="my_info cv-hero">
            <div className="my_details cv-hero-copy">
                <p className="cv-eyebrow">Full Stack Developer</p>
                <h1 className="cv-name">
                    Kawsar Arafat
                </h1>
                <p className="cv-summary">
                    BSc in Computer Science and Technology at Military Institute of Science and Technology with a CGPA of 3.82/4.00.
                    I build clean, practical web applications with React, Node.js, Express.js, MongoDB, Next.js, and Flutter.
                </p>

                <div className="cv-contact-grid">
                    <div className="cv-contact-item">
                        <span className="cv-contact-label">Email</span>
                        <span className="cv-contact-value">kawsar.arafat190@gmail.com</span>
                    </div>
                    <div className="cv-contact-item">
                        <span className="cv-contact-label">Mobile</span>
                        <span className="cv-contact-value">+880 1533985291</span>
                    </div>
                    <div className="cv-contact-item">
                        <span className="cv-contact-label">Address</span>
                        <span className="cv-contact-value">80/3 North Manikdi, Dhaka-1206</span>
                    </div>
                    <div className="cv-contact-item">
                        <span className="cv-contact-label">Github</span>
                        <span className="cv-contact-value">KawsarArafat</span>
                    </div>
                </div>

                <div className="cv-pill-row">
                    <span className="cv-pill">React</span>
                    <span className="cv-pill">Node.js</span>
                    <span className="cv-pill">MongoDB</span>
                    <span className="cv-pill">Next.js</span>
                    <span className="cv-pill">Flutter</span>
                </div>

                <div className="add_pic">
                    <div className="add_button">
                        <a
                            href={`${import.meta.env.BASE_URL}KawsarArafat-CV.pdf`}
                            download="KawsarArafat-CV.pdf"
                            className="download_button1"
                        >
                            Download CV
                        </a>
                        <a href="#contact" className="download_button2">
                            Contact Me
                        </a>
                    </div>
                </div>
            </div>
            <div className="my_picture_ cv-hero-image" />
        </section>
    )
}

export default myInfo


