import {
  FaBookOpen,
  FaLaptopCode,
  FaHandsHelping,
  FaFemale
} from "react-icons/fa";

const Programs = () => {
  return (
    <section id="programs" className="programs">

      <div className="programs-content">
        <span>OUR PROGRAMS</span>
        <h2>Creating Impact Through Action</h2>
      </div>

      <div className="program-grid">

        <div
          className="program-card"
          data-aos="zoom-in"
        >
          <FaBookOpen className="program-icon" />

          <h3>Education Support</h3>

          <p>
            Providing quality education and
            learning opportunities for children.
          </p>
        </div>

        <div
          className="program-card"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <FaLaptopCode className="program-icon" />

          <h3>Skill Development</h3>

          <p>
            Training youth with modern skills
            and career opportunities.
          </p>
        </div>

        <div
          className="program-card"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <FaFemale className="program-icon" />

          <h3>Women Empowerment</h3>

          <p>
            Helping women become independent
            through education and support.
          </p>
        </div>

        <div
          className="program-card"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <FaHandsHelping className="program-icon" />

          <h3>Community Welfare</h3>

          <p>
            Conducting social initiatives and
            community development programs.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Programs;