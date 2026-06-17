import ash from "../images/ash.jpg"; 
import ash1 from "../images/ash1.jpg"; 
import ash2 from "../images/ash2.jpg";
import ash3 from "../images/ash3.jpg"; 
import ash4 from "../images/ash4.jpg";
import ash5 from "../images/ash5.jpeg"; 
import ash6 from "../images/ash6.jpg"; 
import ash8 from "../images/ash8.jpg"; 
   
const Gallery = () => {
  return (
    <section id="gallery" className="gallery">

      <h2>Gallery</h2>

      <div className="gallery-grid">

        <img src={ash} alt="image" />
        <img src={ash1} alt="image" />
        <img src={ash2} alt="image" />
        <img src={ash3} alt="image" />
        <img src={ash4} alt="image" />
        <img src={ash5} alt="image" />
        <img src={ash6} alt="image" />
        <img src={ash8} alt="image" />
      </div>

    </section>
  );
};

export default Gallery;