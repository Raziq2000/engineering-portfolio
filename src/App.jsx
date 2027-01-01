
import Navbar from './components/Navbar';
import './App.css';
import ProjectShowcase from './components/ProjectShowcase';
import AchievementShowcase from './components/AchievementShowcase';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home">
          <div className="hero-content">

            <span className="hero-label">
              ENGINEERING PORTFOLIO
            </span>

            <h1>
              <span>Hi, I'm Raziq Azman.</span>
            </h1>

            <h2>
              Engineering student passionate about electronics,
              embedded systems and technology.
            </h2>

            <p>
              I enjoy turning ideas into practical engineering
              solutions through hardware design, programming
              and hands-on experimentation.
            </p>

            <div className="hero-buttons">
              <a href="#about" className="btn-secondary">
                More About Me
              </a>

              <a href="#engineering" className="btn-primary">
                View My Projects
              </a>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="about-header">
            <span className="hero-label">GET TO KNOW ME</span>
            <h2>Behind the Engineer.</h2>
            <p>
              My background, education, experience and the skills
              I've developed throughout my engineering journey.
            </p>
          </div>

          <div className="about-folder">

          <div className="folder-paper intro-paper">
            <span className="paper-label">01 / INTRODUCTION</span>
            <h3>Getting to know me.</h3>

            <p>
              I'm Raziq Azman, an Engineering Product Development
              student at the Singapore University of Technology and
              Design (SUTD). My journey in electronics began during
              my time at ITE, and I've since gained over five years
              of experience through education, projects and industry exposure.
            </p>

            <p>
              I'm particularly interested in electronics, embedded
              systems and hardware development. I enjoy exploring
              how things work, troubleshooting technical challenges
              and turning ideas into practical solutions through
              hands-on engineering.
            </p>
          </div>

          <div className="folder-paper education-paper">
            <span className="paper-label">02 / EDUCATION RECORD</span>
            <h3>Academic Background</h3>

            <div className="education-entry">
              <div className="education-top">
                <h4>Singapore University of Technology and Design</h4>
                <span>2024 – Present</span>
              </div>
              <p className="education-qualification">
                Bachelor of Engineering · Engineering Product Development
              </p>
              <p>
                Current undergraduate studies focused on engineering
                design, product development and practical problem-solving.
              </p>
            </div>

            <div className="education-entry">
              <div className="education-top">
                <h4>Temasek Polytechnic</h4>
                <span>2019 – 2022</span>
              </div>
              <p className="education-qualification">
                Diploma in Electronics
              </p>
              <p>
                GPA: 3.9 / 4.0 · Director's List · Engineering Scholarship
              </p>
              <p>
                Distinctions in Microcontroller, Digital Fundamentals 2
                and Electronic Devices and Circuits.
              </p>
            </div>

            <div className="education-entry">
              <div className="education-top">
                <h4>ITE College Central</h4>
                <span>2017 – 2018</span>
              </div>
              <p className="education-qualification">
                NITEC in Electronics, Computer Networking and Communication
              </p>
              <p>
                GPA: 4.0 / 4.0 · ACE Leadership Programme
              </p>
              <p>
                Distinctions in Applied Electronics, Electronic
                Communication Systems and Analogue Electronics.
              </p>
            </div>
          </div>

          <div className="folder-paper experience-paper">
            <span className="paper-label">03 / PROFESSIONAL EXPERIENCE</span>
            <h3>Where I've Gained Experience</h3>

            <details className="experience-entry">
              <summary>
                <div>
                  <h4>Trio-Tech International</h4>
                  <p className="experience-role">Engineering Intern · Manufacturing – Fabrication</p>
                </div>
                <span className="experience-date">2026 – 2027</span>
              </summary>
              <ul>
                <li>Reverse engineered the COBIS II burn-in oven communication and operating logic.</li>
                <li>Developed an STM32-based control and monitoring system for the M30-D48/Y power supply.</li>
                <li>Built a C# WPF dashboard for voltage control, monitoring, calibration and testing.</li>
                <li>Explored PCB design using KiCad and performed hardware troubleshooting.</li>
              </ul>
            </details>

            <details className="experience-entry">
              <summary>
                <div>
                  <h4>Nee Soon Medical Corps</h4>
                  <p className="experience-role">Administrative Support Assistant</p>
                </div>
                <span className="experience-date">2022 – 2024</span>
              </summary>
              <ul>
                <li>Coordinated medic rosters across eight medical centres.</li>
                <li>Supported medical coverage arrangements for training operations across Singapore.</li>
                <li>Maintained reports and managed operational data using Microsoft Excel.</li>
              </ul>
            </details>

            <details className="experience-entry">
              <summary>
                <div>
                  <h4>Advanced Micro Foundry</h4>
                  <p className="experience-role">Internship Assistant Engineer</p>
                </div>
                <span className="experience-date">2021 – 2022</span>
              </summary>
              <ul>
                <li>Operated and maintained semiconductor equipment including Mattson, Metal Etcher and OptiProbe.</li>
                <li>Supported wafer inspection and organised experimental data and production results.</li>
                <li>Received a distinction for work performance.</li>
              </ul>
            </details>

            <details className="experience-entry">
              <summary>
                <div>
                  <h4>Gain City</h4>
                  <p className="experience-role">Salesperson</p>
                </div>
                <span className="experience-date">2018 - 2018</span>
              </summary>
              <ul>
                <li>Assisted customers with product enquiries and purchasing decisions.</li>
                <li>Developed customer service and interpersonal communication skills.</li>
              </ul>
            </details>
          </div>

          <div className="folder-paper skills-paper">
            <span className="paper-label">04 / TECHNICAL SKILLS</span>
            <h3>Tools of My Trade</h3>

            <div className="skill-category">
              <h4>Programming Language</h4>
              <div className="skill-tags">
                <span>Python</span>
                <span>C</span>
                <span>Arduino</span>
                <span>C#</span>
                <span>WPF</span>
              </div>
            </div>

            <div className="skill-category">
              <h4>Embedded Systems</h4>
              <div className="skill-tags">
                <span>STM32</span>
                <span>Microcontrollers</span>
                <span>UART</span>
                <span>SPI</span>
                <span>I2C</span>
                <span>Raspberry Pi</span>
                <span>ESP32</span>
              </div>
            </div>

            <div className="skill-category">
              <h4>Electronics & Hardware</h4>
              <div className="skill-tags">
                <span>Analog & Digital Circuit Design</span>
                <span>Hardware Troubleshooting</span>
                <span>PCB Design</span>
                <span>Semiconductor Equipment Operation</span>
                <span>Experimental Data Collection</span>
              </div>
            </div>

            <div className="skill-category">
              <h4>Engineering Tools & Software</h4>
              <div className="skill-tags">
                <span>KiCad</span>
                <span>Fusion 360</span>
                <span>3D Printing</span>
                <span>Laser Cutting</span>
                <span>Microsoft Excel</span>
                <span>Microsoft Office</span>
                <span>Power BI</span>
                <span>Data Analysis</span>
              </div>
            </div>
          </div>

          <div className="folder-paper leadership-paper">
            <span className="paper-label">05 / LEADERSHIP & ACTIVITIES</span>
            <h3>Beyond Engineering</h3>

            <div className="leadership-entry">
              <span className="leadership-number">01</span>
              <div>
                <h4>SUTD Muslim Society</h4>
                <p className="leadership-role">Head of Logistics and Welfare</p>
                <p>
                  Responsible for coordinating logistics and welfare
                  matters while supporting the planning and execution
                  of student activities.
                </p>
              </div>
            </div>

            <div className="leadership-entry">
              <span className="leadership-number">02</span>
              <div>
                <h4>Operations Coordination</h4>
                <p className="leadership-role">Nee Soon Medical Corps</p>
                <p>
                  Coordinated medic rosters across eight medical
                  centres and supported medical coverage arrangements
                  for training operations across Singapore.
                </p>
              </div>
            </div>

            <div className="leadership-entry">
              <span className="leadership-number">03</span>
              <div>
                <h4>Engineering Peers Mentor Club</h4>
                <p className="leadership-role">
                  Head of Logistics · Temasek Polytechnic
                </p>
                <p>
                  Led logistics coordination and supported the planning
                  and organisation of club activities and events while mentoring junior students in electronics and engineering.
                </p>
              </div>
            </div>

            <div className="leadership-entry">
              <span className="leadership-number">04</span>
              <div>
                <h4>ACE Leadership Programme</h4>
                <p className="leadership-role">ITE College Central</p>
                <p>
                  Completed the ACE Leadership Programme, developing
                  teamwork, communication and leadership skills.
                </p>
              </div>
            </div>

          </div>

        </div>
        </section>

        <ProjectShowcase />

        <AchievementShowcase />

        <section id="contact">
          <div className="contact-header">
            <span className="hero-label">GET IN TOUCH</span>
            <h2>Let's Connect.</h2>
            <p>
              I'm always open to connecting with fellow engineers,
              exploring new opportunities and discussing interesting
              engineering projects.
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-info">
              <span className="paper-label">CONTACT INFORMATION</span>
              <h3>Have something in mind?</h3>
              <p>
                Whether it's an engineering opportunity, collaboration
                or simply a conversation about technology, feel free
                to reach out.
              </p>
            </div>

            <div className="contact-links">
              <a href="https://www.linkedin.com/in/muhammad-raziq-bin-azman-0a1045213/" target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <span>↗</span>
              </a>

              <a href="https://github.com/Raziq2000" target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <span>↗</span>
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=raziqworkbusiness@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="contact-email"
              >
                <span>Email Me</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          <div className="contact-footer">
            <p>Designed & Built by Raziq Azman</p>
            <p>Engineering Portfolio · 2026</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
