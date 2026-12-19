import "./About.css";

function About() {
  return (
    <>
      {/* ================= ABOUT ================= */}

      <section id="about" className="section">
        <h2>About Me</h2>

        <div className="about-content">
          <p>
            I am a Software Engineering student at Adama Science and
            Technology University (ASTU), passionate about building
            practical software solutions and continuously improving
            my engineering skills.
          </p>

          <p>
            I work with Java, Python, JavaScript, React, and MySQL.
            I am currently expanding my knowledge of backend development
            with Node.js, TypeScript, and NestJS, while exploring
            ERP development with Python and Odoo.
          </p>

          <p>
            My interests include Backend Development, Full-Stack
            Development, Data Structures and Algorithms, Software
            Architecture, and ERP systems. My goal is to become
            a skilled Software Engineer specializing in building
            reliable and impactful software solutions.
          </p>
        </div>
      </section>

      {/* ================= STATS ================= */}

      <section id="stats" className="stats">
        <div className="stat-card">
          <h2>17+</h2>
          <p>Projects & Contributions</p>
        </div>

        <div className="stat-card">
          <h2>6+</h2>
          <p>Technologies</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Coding Problems</p>
        </div>

        <div className="stat-card">
          <h2>2+</h2>
          <p>Years Learning</p>
        </div>
      </section>
    </>
  );
}

export default About;
