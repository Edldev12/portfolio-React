
import "./Certificates.css";

function Certificates() {
  return (
    <section id="certificates" className="section certificates-section">
      <h2>Experience & Certifications</h2>
      {/* Future Interns Experience */}
      <div className="certificate-card experience-card">

        <h3>Full Stack Web Development Intern</h3>

        <p>
          Completed a Full Stack Web Development internship at
          Future Interns, working on three practical projects:
          Personal Portfolio, Future CRM, and Muscle Fitness Gym
          website concept.
        </p>

        <p>
          <strong>Organization:</strong> Future Interns
        </p>

        <p>
          <strong>Technologies:</strong> React, JavaScript, HTML,
          CSS, Node.js, Express.js, MySQL
        </p>

        <p>
          <strong>Status:</strong> Completed
        </p>
      </div>

      <div className="certificate-container">

        {/* Data Analysis Certificate */}
        <div className="certificate-card">
          <img
            src="/certeficate/data-analysis-fundamentals.png"
            alt="Data Analysis Fundamentals Certificate"
          />

          <h3>Data Analysis Fundamentals</h3>

          <p>
            Verified Certificate of Nanodegree Program Completion.
          </p>

          <p>
            <strong>Issued by:</strong> Great College Ethiopia
          </p>

          <a
            href="https://www.udacity.com/certificate/e/388e795c-c2b4-11ef-b901-f73095e56685"
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-btn"
          >
            📄 View Certificate
          </a>
        </div>

        {/* C++ Certificate */}
        <div className="certificate-card">
          <img
            src="/certeficate/cpp-certificate.jpg"
            alt="C++ Programming Certificate"
          />

          <h3>C++ Programming Certificate</h3>

          <p>
            Successfully completed the{" "}
            <strong>C++ Certification Course</strong> from{" "}
            <strong>Programming Hub</strong>, demonstrating knowledge
            of C++ programming, object-oriented programming, and
            problem-solving fundamentals.
          </p>

          <a
            href="/certeficate/Edlawit Tsegaye_C++.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-btn"
          >
            📄 View Certificate
          </a>
        </div>
        {/* Current Certifications */}
        <div className="certificate-card current-certificates">
          <div className="certificate-placeholder">
            📚
          </div>

          <h3>Currently Learning</h3>

          <p>
            I am continuously developing my software engineering
            skills and working toward new professional certifications.
          </p>
        </div>
        {/* BE-XPERT Frontend Development Certificate */}
        <div className="certificate-card">
          <img
            src="/certeficate/front.png"
            alt="Frontend Development Certificate"
          />

          <h3>Frontend Development Certificate</h3>

          <p>
            Successfully completed a 3-month Frontend Development
            course at BE-XPERT, gaining practical experience in
            building responsive and user-friendly web applications.
          </p>

          <p>
            <strong>Issued by:</strong> BE-XPERT
          </p>
          <a
            href="/certeficate/BEX-fontend-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-btn"
          >
            📄 View Certificate
          </a>
        </div>
        {/* Future Interns Internship Certificate */}
        <div className="certificate-card">
          <div className="certificate-placeholder">
            <img
              src="/certeficate/future.png"
              alt="Full Stack Web Development Internship Certificate"
            />
          </div>

          <h3>Full Stack Web Development Internship Certificate</h3>

          <p>
            Successfully completed the Future Interns Full Stack Web
            Development internship, completing three practical projects
            focused on building web applications.
          </p>

          <p>
            <strong>Issued by:</strong> Future Interns
          </p>

          <a
            href="/certeficate/EDLAWIT_TSEGAYE_Internship_Certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-btn"
          >
            📄 View Certificate
          </a>
        </div>



      </div>
    </section>
  );
}

export default Certificates;
