const About = () => {
  return (
    <section id="about" className="about">

      <div
        className="about-left"
        data-aos="fade-right"
      >
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900"
          alt="NayePankh Foundation"
        />
      </div>

      <div
        className="about-right"
        data-aos="fade-left"
      >

        <span>ABOUT US</span>

        <h2>
          Building Better Futures Through Education
        </h2>

        <p data-aos="fade-up" data-aos-delay="100">
          NayePankh Foundation is dedicated to empowering
          underprivileged communities through education,
          skill development, and meaningful social initiatives.
        </p>

        <p data-aos="fade-up" data-aos-delay="200">
          We work to create opportunities that inspire
          confidence, improve livelihoods, and help
          individuals achieve their full potential.
        </p>

        <div
          className="about-features"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div>✅ Quality Education</div>
          <div>✅ Youth Empowerment</div>
          <div>✅ Community Development</div>
          <div>✅ Social Impact Programs</div>
        </div>

        <button
          data-aos="zoom-in"
          data-aos-delay="400"
        >
          Learn More
        </button>

      </div>

    </section>
  );
};

export default About;