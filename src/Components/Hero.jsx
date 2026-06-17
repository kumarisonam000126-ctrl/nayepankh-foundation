const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div
        className="hero-content"
        data-aos="fade-up"
      >
        <h1
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Giving Wings <br />
          To Dreams
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Empowering lives through education,
          skill development and social impact.
        </p>

        <div
          className="hero-buttons"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <button>
            Become Volunteer
          </button>

          <button className="outline-btn">
            Donate Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;