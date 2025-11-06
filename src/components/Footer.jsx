import React from 'react';
import '../assets/all css/Footer.css'; 

function Footer() {
  return (
    <footer className="container py-5">
  <div className="row footer-content px-2">
   
    <div className="col-12 col-md-5 col-lg-4 footer-content-2">
      <img
        src="https://chlothzy.shop/assets/logo-C9jKJhBG.png"
        alt="Chlothzy logo"
        width="140"
        height="140"
        className="mb-3"
      />
      <p className="small text-muted footer-text">
        Chlothzy Fashion brings bold elegance to your wardrobe. From bodycon
        dresses to chic essentials, we redefine style. Perfect fits, premium
        fabrics — confidence in every thread. Step into the spotlight with
        Chlothzy — where fashion speaks.
      </p>
    </div>

    {/* Right Column */}
    <div className="col-12 col-md-5 col-lg-4 get-touch">
      <div className="mb-4">
        <h6 className="text-uppercase fw-semibold mb-3 small">Company</h6>
        <ul className="list-unstyled small text-muted">
          <li><a href="#" className="text-decoration-none text-muted">Home</a></li>
          <li><a href="#" className="text-decoration-none text-muted">About Us</a></li>
          <li><a href="#" className="text-decoration-none text-muted">Delivery</a></li>
          <li><a href="#" className="text-decoration-none text-muted">Privacy Policy</a></li>
        </ul>
      </div>

      <div>
        <h6 className="text-uppercase fw-semibold mb-3 small">Get in Touch</h6>
        <p className="small mb-1"><strong>Phone:</strong> 8505835814</p>
        <p className="small mb-1"><strong>Email:</strong> contact@chlothzy.shop</p>
        <p className="small fw-semibold mt-3 mb-0">Address:</p>
        <p className="small text-muted">
          Unit-113, Malabar Hill <br />
          Maharashtra - 400006
        </p>
      </div>
    </div>
  </div>

  <hr className="my-4" />

  <div className="text-center small text-muted">
    Copyright 2025@ chlothzy.shop - All Rights Reserved.
  </div>
  <div className="text-center fw-semibold mt-2">
    Follow us on Instagram for daily style inspo
  </div>
  <div className="text-center mt-2 fs-4 text-danger">
    <i className="fab fa-instagram"></i>
  </div>
</footer>

  );
}

export default Footer;
