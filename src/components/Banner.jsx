import bhootbangla from "../assets/bhooth-bangla.avif";
import dhurandhar from "../assets/dhurandhar.jpg";
import lalo from "../assets/lalo.jpg";
import Mithdamaheman from "../assets/Mithda maheman.jpg";
import Thamma from "../assets/Thamma.avif";
import "../index.css"


const Banner = () => {
  return (
    <div
      id="carouselExample"
      className="carousel slide"
      data-bs-ride="carousel"
        data-bs-interval="2000" 
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={bhootbangla} className="d-block w-100" alt="movie1" />
        </div>

        <div className="carousel-item">
          <img src={dhurandhar} className="d-block w-100" alt="movie2" />
        </div>

        <div className="carousel-item">
          <img src={lalo} className="d-block w-100" alt="movie3" />
        </div>

        <div className="carousel-item">
          <img src={Mithdamaheman} className="d-block w-100" alt="movie4" />
        </div>

        <div className="carousel-item">
          <img src={Thamma} className="d-block w-100" alt="movie4" />
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default Banner;
