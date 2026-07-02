import React from 'react'
import '../App.css'

const personalInfo = () => {
  return (
    <section className="about_me cv-section">
      <div className="first_phase cv-section-head">
        <div>
          <h3>About &amp; Background</h3>
          <b>Education, Experience, and Achievements</b>
        </div>
        <p className="cv-section-text">
          I&apos;m a Computer Science and Technology student at MIST with hands-on experience in full-stack development, academic projects, and technical clubs.
        </p>
      </div>

      <div className="cv-grid">
        <div className="cv-card">
          <h4>Education</h4>
          <div className="cv-list">
            <div className="cv-list-item">
              <strong>Military Institute of Science and Technology</strong>
              <span>Dhaka, Bangladesh • BSc in Computer Science and Technology • CGPA 3.82/4.00 • 2026</span>
            </div>
            <div className="cv-list-item">
              <strong>Adamjee Cantonment College</strong>
              <span>Dhaka, Bangladesh • HSC • GPA 5.00/5.00 • 2021</span>
            </div>
            <div className="cv-list-item">
              <strong>BAF Shaheen College, Kurmitola</strong>
              <span>Dhaka, Bangladesh • SSC • GPA 5.00/5.00 • 2019</span>
            </div>
          </div>
        </div>

        <div className="cv-card">
          <h4>Experience</h4>
          <div className="cv-list">
            <div className="cv-list-item">
              <strong>NEXT Ventures</strong>
              <span>Dhaka, Bangladesh • Trainee • Industrial training for 15 days • May 2025</span>
            </div>
            <div className="cv-list-item">
              <strong>MIST Computer Club</strong>
              <span>Dhaka, Bangladesh • Member</span>
            </div>
            <div className="cv-list-item">
              <strong>MIST Cyber Security Club</strong>
              <span>Dhaka, Bangladesh • Member</span>
            </div>
          </div>
        </div>

        <div className="cv-card cv-card-wide">
          <h4>Achievements</h4>
          <div className="cv-badge-row">
            <span className="cv-badge">14th Place - Independence Day Programming Contest 2023</span>
            <span className="cv-badge">85th Place - MIST LEETCON 2023 HACKMEIFYOUCAN</span>
            <span className="cv-badge">Dean&apos;s List - First and Third Year</span>
            <span className="cv-badge">2nd Place - Intra College Physics Olympiad</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default personalInfo