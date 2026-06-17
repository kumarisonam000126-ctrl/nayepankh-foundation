const Volunteer = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Application Submitted Successfully!");
  };

  return (
    <section className="volunteer">

      <div className="volunteer-content">
        <span>JOIN OUR MISSION</span>

        <h2>Become A Volunteer</h2>

        <p>
          Join hands with us and help create
          positive change in society.
        </p>
      </div>

      <form
        className="volunteer-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          required
        />

        <textarea
          rows="5"
          placeholder="Why do you want to volunteer?"
          required
        ></textarea>

        <button type="submit">
          Apply Now
        </button>

      </form>

    </section>
  );
};

export default Volunteer;