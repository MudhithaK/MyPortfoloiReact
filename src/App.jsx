import React from "react";
import { Github, Mail, ArrowDown, Code2, GraduationCap, UserRound, Menu, X, Award,Linkedin } from "lucide-react";
import { useState } from "react";
import profilePic from './assets/profile.jpg';
import bgVideo from './assets/background.mp4';
import { useRef, useEffect } from "react";

import library from "./assets/library.png";
import brain from "./assets/brain.png";
import move from "./assets/move.png";
import wedding from "./assets/wedding.png";
import food from "./assets/food.png";
import laptop from "./assets/laptop.png";
import iot from "./assets/iot.png";


const softSkills = [
  "Leadership","Problem Solving",
  "Team Collaboration","Communication","Adaptability","Time Management", "Critical Thinking"
];

const skills = [
  { name: "Java", level: 80, color: "#a40fa284" },
  { name: "JavaScript", level: 85, color: "#a40fa284" },
  { name: "React", level: 80, color: "#d33fd184" },
  { name: "React Native", level: 75, color: "#d33fd184" },
  { name: "Node.js", level: 75, color: "#e459e284"},
  { name: "Python", level: 85, color: "#e459e284" },
  { name: "AI", level: 70, color: "#ec69ea84" },
  { name: "Machine Learning", level: 75, color: "#ec69ea84" },
  { name: "Deep Learning", level: 70, color: "#f183ef84" },
  { name: "MongoDB", level: 75, color: "#f183ef84" },
  { name: "MySQL", level: 75, color: "#f393f184" },
  { name: "HTML", level: 90, color: "#f393f184" },
  { name: "CSS", level: 85, color: "#f3a3f184" },
  { name: "Git", level: 90, color: "#f3a3f184" },
  { name: "REST APIs", level: 80, color: "#edb0eb84" },
  { name: "AWS", level: 65, color: "#edb0eb84" },
];


const projects = [
  {
    title: "Library Management System",
    text: "Developed a Library Management System using Java and MySQL (XAMPP) to manage book records, user data, and borrowing processes. Implemented features such as book issue/return with receipt tracking, search functionality, and database integration.",
    tags: ["Java", "MySQL", "XAMPP"],
    image:library
  },
  {
    title: "Brain Tumor Detection",
    text: "A deep-learning project using transfer learning with EfficientNetB0 to classify brain tumor images into four classes.",
    tags: ["Python", "TensorFlow", "EfficientNetB0", "Deep Learning"],
    image: brain
  },
  {
    title: "Film Views Predictor",
    text: "Built a machine learning web application to predict film view counts using Flask and Random Forest algorithm. ",
    tags: ["Python", "Flask", "Random Forest"],
    image: move
  },
  {
    title: "Wedding Cost Finder & Calculator",
    text: "A web application for finding wedding-related services and estimating costs.",
    tags: ["React", "Node.js", "MongoDB"],
    image: wedding
  },
  {
    title: "Food Ordering System",
    text: "A web application for ordering food from different restaurants.",
    tags: ["React", "Node.js", "MongoDB"],
    image: food
  },
  {
    title: "Laptop Price Prediction System",
    text: "A web application for predicting laptop prices based on their specifications.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    image: laptop
  },
  {
    title: "Real-Time IoT-Based Environment Monitoring & Alerting System with ESP32",
    text: "A System for monitoring environmental conditions in real-time and sending alerts.",
    tags: ["Python", "IoT", "ESP32"],
    image: iot
  }

];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
const skillsRef = useRef(null);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setSkillsVisible(true);
        observer.disconnect(); // only animate once
      }
    },
    { threshold: 0.3 }
  );

  if (skillsRef.current) observer.observe(skillsRef.current);

  return () => observer.disconnect();
}, []);


  return (
    <div className="app">
      <header className="header">
        <nav className="nav container">
          <a className="logo" href="#home" onClick={closeMenu}>
            Mudhitha<span>.</span>
          </a>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["home", "about", "skills", "projects", "education"].map((item) => (
              <a key={item} href={`#${item}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <div className="video-bg-container">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="bg-video"
  >
            <source src={bgVideo} type="video/mp4" />
              Your browser does not support the video tag.
          </video>
  
          {/* Dark overlay to ensure your text remains readable */}
          <div className="video-overlay"></div>
        </div>







        <section id="home" className="hero container">
          <div className="hero-content">
            <p className="eyebrow">SOFTWARE ENGINEERING UNDERGRADUATE</p>
            <h1>
              Hi, I'm <span>Mudhitha Kalpani</span>
            </h1>
            <h2>B.Comp. (Honours) in Software Engineering</h2>
            <p className="hero-text">
              I am an undergraduate software engineering student interested in
              web development, mobile applications, artificial intelligence,
              and building practical software solutions.
            </p>

            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                View My Work
              </a>
              <a className="btn secondary" href="https://mail.google.com/mail/?view=cm&fs=1&to=mudhithakalpani08@gmail.com&su=Portfolio%20Inquiry" 
              target="_blank" rel="noopener noreferrer" aria-label="Email">
                Contact Me
              </a>
            </div>

            <div className="socials">
              <a href="https://github.com/MudhithaK" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github />
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mudhithakalpani08@gmail.com&su=Portfolio%20Inquiry" 
              target="_blank" rel="noopener noreferrer" aria-label="Email">
              <Mail />
              </a>
              <a href="https://www.linkedin.com/in/mudhitha-kalpani-a6736b352" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin />
              </a>
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="image-glow" />
            <div className="profile-placeholder">
              <UserRound size={105} strokeWidth={1.2} />
               <img
                className="profile-photo"
                src={profilePic}
                alt="Mudhitha Kalpani"
                />
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">ABOUT ME</p>
              <h2>Who I Am</h2>
            </div>

            <div className="about-me">

              <div className="about-card">

                <h2 className="about-title">About <span>Me</span></h2>
              <div className="about-me-card">
                <ul className="info-list">
                  <li className="info-item">
                    <span className="info-label">Name</span>
                    <span className="info-value">W.P. Mudhitha Kalpani Wijesingha</span>
                  </li>
                  <li className="info-item">
                    <span className="info-label">Gender</span>
                    <span className="info-value">Female</span>
                  </li>
                  <li className="info-item">
                    <span className="info-label">Country</span>
                    <span className="info-value">Sri Lanka</span>
                  </li>
                  <li className="info-item">
                    <span className="info-label">Address</span>
                    <span className="info-value">Myland State, Kadawalagedara, Munamaldeniya</span>
                  </li>
                  <li className="info-item">
                    <span className="info-label">Phone</span>
                    <a href="https://wa.me/94715301385?text=Hi%20Mudhitha,%20I%20saw%20your%20portfolio!" 
                    target="_blank" rel="noopener noreferrer" className="info-value info-link">+94 74 300 9661</a>
                  </li>
                  <li className="info-item">
                    <span className="info-label">Email</span>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mudhithakalpani08@gmail.com&su=Portfolio%20Inquiry" 
                      target="_blank" rel="noopener noreferrer" aria-label="Email" className="info-value info-link">
                    mudhithakalpani08@gmail.com
                    </a>
                  </li>
                  <li className="info-item">
                    <span className="info-label">LinkedIn</span>
                    <a href="https://www.linkedin.com/in/mudhitha-kalpani-a6736b352"
                    target="_blank" rel="noreferrer" className="info-value info-link">
                    Mudhitha Kalpani
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            </div>
            <div className="about-grid">
              <div className="about-card">
                <UserRound />
                <h3>Software Engineering Student</h3>
                <p>
                  I am currently pursuing a B.Comp. (Honours) degree in
                  Software Engineering and developing my skills through
                  academic and personal projects.
                </p>
              </div>

              <div className="about-card">
                <Code2 />
                <h3>Developer</h3>
                <p>
                  I enjoy creating responsive web and mobile applications, Machine Learning, Deep Learning and
                  working with modern technologies such as AI, React, Node.js, Flask and
                  Python.
                </p>
              </div>

              <div className="about-card">
                <GraduationCap />
                <h3>Continuous Learner</h3>
                <p>
                  I am interested in learning new technologies and improving
                  my problem-solving and software development abilities.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section id="skills" className="section alt" ref={skillsRef}>
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MY SKILLS</p>
              <h2>Technologies I Work With</h2>
            </div>

           <div className="skills-bars-grid">
            {skills.map((skill, index) => (
            <div className="skill-bar" key={skill.name}>
              <div className="skill-bar-track">
                <div className="skill-bar-fill"
                  style={{
                    width: skillsVisible ? `${skill.level}%` : "0%",
                    backgroundColor: skill.color,
                    transitionDelay: `${index * 80}ms`,
                    }}>
                 <span className="skill-bar-label">{skill.name}</span>
                </div>
              </div>
              <span className="skill-bar-percent">
               {skillsVisible ? `${skill.level}%` : "0%"}
              </span>
            </div>
            ))}
            </div>
          </div>

        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"></p>
            <h2>Soft Skills</h2>
          </div>
        <div className="skills-group">
          <div className="skills-grid">
            {softSkills.map((skill) => (
              <div className="skill soft-skill" key={skill}>
              {skill}
              </div>
            ))}
         </div>
        </div>
      </div>
      </section>


       <section id="projects" className="section">
       <div className="container">
        <div className="section-heading">
          <p className="eyebrow">PROJECTS</p>
          <h2>Selected Work</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
          <article className="project-card" key={project.title}>
          <h3>{project.title}</h3>
            <div className="project-image">
              <img
              src={project.image}
              alt={project.title}
              />
            </div>

            <p>{project.text}</p>

            <div className="tags">
              {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
            </div>

          </article>
          ))}
          </div>
        </div>
        </section>

        <section id="education" className="section alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">EDUCATION</p>
              <h2>My Academic Journey</h2>
            </div>

            <div className="education-card">
              <div className="edu-icon"><GraduationCap /></div>
              <div>
                <h3>B.Comp. (Honours) in Software Engineering</h3>
                <p className="institution">University of Sri Jayewardenepura</p>
                <p>
                  Undergraduate studies in software engineering, covering
                  programming, databases, web development, software design,
                  artificial intelligence and related computing areas.
                </p>
              </div>
            </div>


            <div className="education-card">
              <div className="edu-icon"><Award /></div>
              <div>
                <h3>ICT & Computing Diploma</h3>
                <p className="institution">IDM</p>
              </div>
            </div>

            <div className="education-card">
              <div className="edu-icon"><Award /></div>
              <div>
                <h3>Java Programming course</h3>
                <p className="institution">SLIIT</p>
              </div>
            </div>

            <div className="education-card">
              <div className="edu-icon"><Award /></div>
              <div>
                <h3>Introduction to Software Quality Assurance</h3>
                <p className="institution">UoM- online</p>

                <h3>AWS  Training & Certification</h3>
                <p className="institution">AWS</p>
                
                <h3>Web Design for Beginners</h3>
                <p className="institution">UoM- online</p>
                
                <h3>Python for Beginners</h3>
                <p className="institution">UoM- online</p>

                <h3>Python Programming course</h3>
                <p className="institution">UoM- online</p>
              </div>
            </div>

            
          </div>
        </section>

        <section className="contact section">
          <div className="container contact-box">
            <div>
              <p className="eyebrow">GET IN TOUCH</p>
              <h2>Let's build something together.</h2>
              <p>Feel free to contact me for opportunities, projects or collaboration.</p>
            </div>
            <a className="btn primary"href="https://mail.google.com/mail/?view=cm&fs=1&to=mudhithakalpani08@gmail.com&su=Portfolio%20Inquiry" 
              target="_blank" rel="noopener noreferrer" aria-label="Email">
              Email Me <ArrowDown className="arrow-up" />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <a className="logo" href="#home">Mudhitha<span>.</span></a>
            <p>Software Engineering Undergraduate</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
          </div>
          <p className="copyright">© Mudhitha Kalpani. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;