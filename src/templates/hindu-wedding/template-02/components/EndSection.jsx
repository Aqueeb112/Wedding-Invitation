import React from "react";
import endImg from '../assets/bgend.webp';

const EndSection = () => {

  return (
    <section id="end" className="end-section">
      <p className="cap an l in">
        With love &amp; gratitude
      </p>

      <h2 className="s wr rv in">Thank You</h2>

      <img
        className="orn an z in"
        src=""
        alt=""
      />

      <p className="an l in">
        for your love and blessings.
        <br />
        Our celebration will not
        <br />
        be complete without you.
      </p>

      <p className="end-with-love an r in">
        <i>With love,</i>
      </p>

      <p className="end-couple s wr rv an l in">
        Jyotirmaya &amp; Sibani
      </p>

      <p className="end-family an r in">
        Bubu, Champi, Lipa, Jaga, Munu, Ramesh, Depali
        <br />
        &amp; the elders of The Nayak Family
      </p>

      <p className="cap an r in end-blessing-title">
        Leave us a blessing
      </p>


      <p className="an l in">
        <i>A butterfly will carry it up to us.</i>
      </p>

      <div className="end-footer">
        <img
          className="path an u in"
          src=""
          alt=""
        />

        <a
          className="pill credit"
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/917084892461?text=Hello%20Zenviq%2C%20mujhe%20aisa%20wedding%20invitation%20design%20chahiye."
        >
          Created by <b>Aqueeb</b>
        </a>
      </div>

      <img src={endImg} alt="" className="endimg" />
    </section>
  );
};

export default EndSection;
