import React from 'react'
import '../App.css'

const skills = () => {
  return (
    <section className='my_skills cv-section'>
      <b>Skills</b>
      <p className="cv-section-text">
        A mix of development, AI/ML, database, and hardware tools I use across academic and personal projects.
      </p>

      <div className="cv-grid cv-grid-skills">
        <div className="cv-card">
          <h4>Programming Languages</h4>
          <div className="cv-chip-grid">
            <span className="cv-chip">C</span>
            <span className="cv-chip">C++</span>
            <span className="cv-chip">JavaScript</span>
            <span className="cv-chip">TypeScript</span>
            <span className="cv-chip">Python</span>
          </div>
        </div>

        <div className="cv-card">
          <h4>Frameworks &amp; Libraries</h4>
          <div className="cv-chip-grid">
            <span className="cv-chip">Node.js</span>
            <span className="cv-chip">Express.js</span>
            <span className="cv-chip">React</span>
            <span className="cv-chip">Next.js</span>
            <span className="cv-chip">Flutter</span>
            <span className="cv-chip">NumPy</span>
            <span className="cv-chip">Pandas</span>
            <span className="cv-chip">Scikit-Learn</span>
          </div>
        </div>

        <div className="cv-card">
          <h4>Databases</h4>
          <div className="cv-chip-grid">
            <span className="cv-chip">MongoDB</span>
            <span className="cv-chip">Oracle</span>
            <span className="cv-chip">MySQL</span>
            <span className="cv-chip">Supabase</span>
          </div>
        </div>

        <div className="cv-card">
          <h4>AI/ML Tools &amp; Utilities</h4>
          <div className="cv-chip-grid">
            <span className="cv-chip">FAISS</span>
            <span className="cv-chip">HuggingFace</span>
            <span className="cv-chip">LM Studio</span>
            <span className="cv-chip">Git</span>
            <span className="cv-chip">GitHub</span>
            <span className="cv-chip">Figma</span>
            <span className="cv-chip">Arduino</span>
          </div>
        </div>

        <div className="cv-card cv-card-wide">
          <h4>Areas of Interest</h4>
          <div className="cv-chip-grid">
            <span className="cv-chip">Artificial Intelligence</span>
            <span className="cv-chip">Machine Learning</span>
            <span className="cv-chip">Deep Learning</span>
            <span className="cv-chip">LLMs</span>
            <span className="cv-chip">NLP</span>
            <span className="cv-chip">Full-Stack Development</span>
            <span className="cv-chip">Cybersecurity</span>
          </div>
        </div>
      </div>

    </section>
  )
}

export default skills