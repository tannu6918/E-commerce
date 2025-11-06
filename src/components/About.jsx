import React from 'react';
import '../assets/all css/About.css';


function About() {
  return (
    <>






      <section className="about-section container ">
        <hr className="mb-4" />
        <h1>
          ABOUT <strong>US</strong>
          <span class="line"></span>
        </h1>

        <div className="row align-items-start about-content">
          <div className="col-md-5 mb-4 mb-md-0">
            <img
              src="https://chlothzy.shop/assets/about_img-CnrQFd3s.png"
              alt="Chlothzy Fashion"
              className="img-fluid"
              style={{ maxHeight: '550px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-7 m-auto">

            <p className="mb-4">
              <strong>Chlothzy</strong> is your go-to destination for premium fashion that speaks elegance,
              confidence, and modern style. We believe in celebrating every body type through bold and beautiful
              silhouettes — especially our signature <strong>bodycon dresses</strong> designed to turn heads.
            </p>
            <p className="mb-4">
              Our curated collections reflect the latest trends while maintaining timeless quality. Whether you're
              dressing up for a party or owning your everyday look, <strong>Chlothzy</strong> ensures you're always
              fashion-forward with comfort and flair.
            </p>
            <p className="fw-bold mb-1">Our Mission</p>
            <p>
              At <strong>Chlothzy</strong>, our mission is to empower individuals through style. We aim to offer easy
              access to high-quality, trendsetting apparel that makes you feel confident in your own skin — especially
              with our standout bodycon range.
            </p>

          </div>
        </div>
      </section>
      <section className="choose-us container">

        <h1>
          WHY <strong>CHOOSE US</strong>
          <span class="line"></span>
        </h1>
        <div className="row about-cards">
          <div className="col-md-4 mb-4 about-card">
            <h3 style={{ fontSize: '15px', fontWeight: '700' }}>Flattering Fits:</h3>
            <p>Our bodycon dresses are crafted to enhance every curve with premium stretchable fabrics.</p>
          </div>
          <div className="col-md-4 mb-4 about-card">
            <h3 style={{ fontSize: '15px', fontWeight: '700' }}>Effortless Shopping:</h3>
            <p>Browse, choose, and flaunt – our site makes fashion accessible and seamless to shop.</p>
          </div>
          <div className="col-md-4 mb-4 about-card">
            <h3 style={{ fontSize: '15px', fontWeight: '700' }}>Fashion that Empowers:</h3>
            <p>At Chlothzy, we’re all about bold confidence—each dress is designed to make a statement.</p>
          </div>
        </div>


        <div className="subscribe-section mb-5 ">
          <p className="subscribe-small">
            Join the Chlothzy Style Community
          </p>
          <h2 className="subscribe-title">Subscribe now & get 20% off</h2>
          <p className="subscribe-desc">
            Chlothzy Fashion – Where Style Meets Confidence.
          </p>
          <form aria-label="Subscribe form" className="subscribe-form">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              required
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </section>

    </>
  );
}

export default About;
