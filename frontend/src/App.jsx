
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaDownload,
  FaMapMarkerAlt,
  FaCode,
  FaExternalLinkAlt,
  FaGraduationCap,
  FaBriefcase,
  FaCertificate,
  FaBrain,
  FaPhone,
  FaFilePdf,
} from "react-icons/fa";

import "./App.css";

// TECHNICAL SKILLS
const skills = [
  "Python",
  "Java",
  "HTML",
  "CSS",
  "React",
  "Spring Boot",
  "SQL",
  "Machine Learning",
  "Deep Learning",
  "IoT",
];

// PROJECTS
const projects = [
  {
    title: "Stock Price Prediction Using LSTM and Explainable AI",
    description:
      "Developed a stock price prediction system using LSTM deep learning techniques and Explainable AI to forecast stock trends and improve model interpretability.",
    tech: ["Python", "LSTM", "Deep Learning", "Explainable AI"],
    github:
      "https://github.com/25-Kaaviya/Stock-Price-Prediction-Using-LSTM-and-Explainable-AI",
  },
  {
    title: "Campus Management System",
    description:
      "Built a full-stack Campus Management System using Spring Boot, JSP and H2 Database to manage student records and campus operations.",
    tech: ["Java", "Spring Boot", "JSP", "H2 Database"],
    github:
      "https://github.com/25-Kaaviya/CampusManagementSystem",
  },
  {
    title: "Student Mental Pressure Monitoring System",
    description:
      "Developed an IoT and machine learning-based wearable system with sensor integration and Blynk Cloud for real-time student stress monitoring.",
    tech: ["IoT", "Machine Learning", "Sensors", "Blynk Cloud"],
    github:
      "https://github.com/25-Kaaviya/Student-Mental-Pressure-Monitoring-System",
  },
  {
    title: "Heart Disease Prediction Using YOLOv8",
    description:
      "Explore my Heart Disease Prediction project using YOLOv8. Visit the GitHub repository to view the implementation and project code.",
    tech: ["Python", "YOLOv8", "Machine Learning"],
    github:
      "https://github.com/25-Kaaviya/Heart-Disease-Prediction-using-YOLOV8",
  },
];

// EDUCATION
const education = [
  {
    degree: "Bachelor of Technology",
    course: "Information Technology",
    institution: "Sri Ramakrishna Engineering College",
    location: "Coimbatore, India",
    duration: "Nov 2022 – May 2026",
    result: "CGPA: 8.18",
  },
  {
    degree: "Higher Secondary Certificate",
    course: "HSC",
    institution: "Saratha Matric Higher Secondary School",
    location: "Gobichettipalayam, India",
    duration: "Jun 2021 – Apr 2022",
    result: "91.83%",
  },
  {
    degree: "Secondary School Leaving Certificate",
    course: "SSLC",
    institution: "Amma Matric Higher Secondary School",
    location: "Punjai Puliampatti, India",
    duration: "Jun 2019 – May 2020",
    result: "88.2%",
  },
];

// CERTIFICATIONS
const certifications = [
  {
    name: "Fundamentals of Deep Learning",
    provider: "NVIDIA",
  },
  {
    name: "Enterprise Design Thinking Practitioner",
    provider: "IBM",
  },
  {
    name: "AWS Academy Cloud Foundations",
    provider: "AWS Academy",
  },
];

// AREAS OF INTEREST
const interests = [
  "Deep Learning",
  "Artificial Intelligence",
  "Machine Learning",
];

function App() {
  return (
    <div className="portfolio" id="home">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          <div className="brand-logo">K</div>

          <div className="brand-details">
            <h3>Kaavya M</h3>
            <p>IT Graduate · Software Developer</p>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Contact Me <FaArrowRight />
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">

          <div className="hero-text">
            <p className="intro-label">HELLO, I'M</p>

            <h1>
              Kaavya <span>M</span>
            </h1>

            <div className="role-tag">
              Software Developer | IT Graduate
            </div>

            <p className="hero-description">
              Information Technology graduate with hands-on
              experience in software development, ERP systems,
              web applications, machine learning and deep learning
              projects. Proficient in Python, Java, SQL and React,
              with a strong foundation in unit testing, debugging
              and technical documentation. Passionate about
              developing practical software solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore Projects <FaArrowRight />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me <FaEnvelope />
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/kaavya-m-344544258"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin /> LinkedIn
              </a>

              <span>•</span>

              <a
                href="https://github.com/25-Kaaviya"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub /> GitHub
              </a>
            </div>

            {/* RESUME DOWNLOAD */}
            <a
              href="/resume.pdf"
              className="resume-download-card"
              download="Kaavya_M_Resume.pdf"
            >
              <div className="resume-icon">
                <FaFilePdf />
              </div>

              <div className="resume-info">
                <h3>My Professional Resume</h3>
                <p>Download my latest resume in PDF format</p>
              </div>

              <FaDownload className="resume-arrow" />
            </a>
          </div>

          {/* PROFILE PHOTO */}
          <div className="hero-image-section">
            <div className="image-glow">
              <div className="image-border">
                <img
                  src="/profile.jpg"
                  alt="Kaavya M Profile"
                  className="profile-image"
                />
              </div>
            </div>

            <div className="profile-caption">
              <h3>Kaavya M</h3>
              <p>Software Developer</p>
            </div>

            <div className="location">
              <FaMapMarkerAlt />
              <span>Erode, Tamil Nadu, India</span>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-title">
          <p>INTRODUCTION</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-card">
          <p>
            I am a B.Tech Information Technology graduate from
            Sri Ramakrishna Engineering College, Coimbatore.
            I have hands-on experience in software development,
            ERP systems and web application development.
            My technical interests include artificial intelligence,
            machine learning and deep learning. I enjoy solving
            problems, building useful applications and continuously
            improving my technical skills.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="section-title">
          <p>WHAT I WORK WITH</p>
          <h2>Technical <span>Skills</span></h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <FaCode />
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="section-title">
          <p>PROFESSIONAL JOURNEY</p>
          <h2>Work <span>Experience</span></h2>
        </div>

        <div className="experience-card">
          <div className="experience-heading">
            <FaBriefcase />
            <span>INTERNSHIP EXPERIENCE</span>
          </div>

          <h3>Software Development Intern</h3>

          <h4>Sri Ethiraja Technologies</h4>

          <p className="experience-location">
            Coimbatore, India
          </p>

          <p className="experience-date">
            June 2024 – July 2024
          </p>

          <div className="experience-description">
            <p>
              Developed and deployed web applications and an
              ERP-based Recruitment Management System, adhering
              to defined coding standards and project timelines.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="section-title">
          <p>MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={index}>
              <div className="project-number">
                PROJECT 0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-list">
                {project.tech.map((technology, techIndex) => (
                  <span key={techIndex}>
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <FaGithub /> View Source Code <FaExternalLinkAlt />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <div className="section-title">
          <p>ACADEMIC JOURNEY</p>
          <h2>My <span>Education</span></h2>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-icon">
                <FaGraduationCap />
              </div>

              <div className="education-content">
                <h3>{item.degree}</h3>

                <p>{item.course}</p>

                <h4>{item.institution}</h4>

                <span>{item.location}</span>

                <div className="education-meta">
                  <span>{item.duration}</span>
                  <strong>{item.result}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section" id="certifications">
        <div className="section-title">
          <p>ACHIEVEMENTS</p>
          <h2>My <span>Certifications</span></h2>
        </div>

        <div className="certifications-grid">
          {certifications.map((certificate, index) => (
            <div className="certification-card" key={index}>
              <FaCertificate />

              <h3>{certificate.name}</h3>

              <p>{certificate.provider}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AREAS OF INTEREST */}
      <section className="section" id="interests">
        <div className="section-title">
          <p>WHAT INSPIRES ME</p>
          <h2>Areas of <span>Interest</span></h2>
        </div>

        <div className="interests-grid">
          {interests.map((interest, index) => (
            <div className="interest-card" key={index}>
              <FaBrain />
              <h3>{interest}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="section-title">
          <p>LET'S CONNECT</p>
          <h2>Get In <span>Touch</span></h2>
        </div>

        <div className="contact-card">
          <h3>Have an opportunity for me?</h3>

          <p>
            I am interested in software development opportunities
            where I can apply my technical knowledge, contribute
            to projects and continue growing professionally.
            Feel free to connect with me.
          </p>

          <a
            href="mailto:kaavya25062005@gmail.com?subject=Portfolio%20Contact"
            className="primary-button"
          >
            Email Me <FaEnvelope />
          </a>

          <div className="contact-details">
            <a href="mailto:kaavya25062005@gmail.com">
              <FaEnvelope />
              kaavya25062005@gmail.com
            </a>

            <a href="tel:+916382253141">
              <FaPhone />
              +91 6382253141
            </a>
          </div>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/kaavya-m-344544258"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin /> LinkedIn Profile
            </a>

            <a
              href="https://github.com/25-Kaaviya"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Kaavya M. All rights reserved.</p>

        <a href="#home">Back to Top ↑</a>
      </footer>

    </div>
  );
}

export default App;
