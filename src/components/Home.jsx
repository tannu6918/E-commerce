import React from "react";
import "../assets/all css/Home.css";
import { Container, Row, Col, Image } from "react-bootstrap";
import collections from "../api/Latest.json";
import saller from "../api/saller.json";
import { Link } from 'react-router-dom';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faCheck,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";

function Home() {
  return (
    <>
      <div className="container">
        <div className="chlothzy-section">
          <div className="chlothzy-container">
            <div className="chlothzy-text">
              <p className="our ">OUR BESTSELLERS</p>
              <h1>Chlothzy Arrivals</h1>
              <p className="shop">SHOP NOW</p>
            </div>
            <div className="chlothzy-image">
              <img
                src="https://chlothzy.shop/assets/hero_img-uMuzwHEB.png"
                alt="Chlothzy"
              />
            </div>
          </div>
        </div>

        <div className="LATEST-COLLECTIONS">
          <Container>
            <div className="text-center">
              <h2
                className="fw-semibold text-secondary"
                style={{ letterSpacing: "0.1em", marginTop: "6rem" }}
              >
                LATEST{" "}
                <span className="fw-bold text-dark">
                  COLLECTIONS{" "}
                  <span
                    style={{
                      display: "inline-block",
                      verticalAlign: "middle",
                      borderBottom: "2px solid #212529",
                      width: "4rem",
                      marginLeft: "0.5rem",
                      marginBottom: "0.5rem",
                    }}
                  ></span>
                </span>
              </h2>
            </div>
            <p
              className="text-center text-secondary mb-5 "
              style={{
                maxWidth: "750px",
                fontSize: "18px",
                fontWeight: "400",
                textAlign: "center",
                margin: "0 auto",
              }}
            >
              Chlothzy’s latest collection is where elegance meets trend.
              Fashion that speaks your style.
            </p>
            <Row className="g-4 justify-content-center">
              {collections.map(({ id,title, price, imgSrc, alt }) => (
                <Col key={id} xs={12} sm={6} md={4} lg={4} xl={3}>
                 <Link to={`/productDetail/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Image
                    src={imgSrc}
                    alt={alt}
                    rounded
                    fluid
                    style={{
                      objectFit: "cover",
                      height: "300px",
                      width: "100%",
                    }}
                  />
                  <h3 className="mt-2 text-bottom">{title}</h3>
                  <p className="text-bottom-2">{price}</p>
                  </Link>
                </Col>
              ))}
            </Row>
          </Container>
        </div>

        <div className="BEST-SELLERS">
          <Container>
            <div className="text-center mb-">
              <h2
                className="fw-semibold text-secondary"
                style={{ letterSpacing: "0.1em", marginTop: "6rem" }}
              >
                BEST{" "}
                <span className="fw-bold text-dark">
                  {" "}
                  SELLERS{" "}
                  <span
                    style={{
                      display: "inline-block",
                      verticalAlign: "middle",
                      borderBottom: "2px solid #212529",
                      width: "4rem",
                      marginLeft: "0.5rem",
                      marginBottom: "0.5rem",
                    }}
                  ></span>
                </span>
              </h2>
              <p
                className="text-center text-secondary mb-5 "
                style={{
                  maxWidth: "750px",
                  fontSize: "18px",
                  fontWeight: "400",
                  textAlign: "center",
                  margin: "0 auto",
                }}
              >
                Our best seller — loved by many, styled by all. Elevate your
                look with timeless charm.
              </p>
            </div>

            <Row className="g-4 justify-content-center">
              {saller.map(({ id, title, price, imgSrc, alt }) => (
                <Col key={id} xs={12} sm={6} md={4} lg={4} xl={3}>
                  <Link to={`/productDetail/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Image
                    src={imgSrc}
                    alt={alt}
                    rounded
                    fluid
                    style={{
                      objectFit: "cover",
                      height: "300px",
                      width: "100%",
                    }}
                  />
                  <h3 className="mt-2  text-bottom">{title}</h3>
                  <p className="text-bottom-2">{price}</p>
                  </Link>
                </Col>
              ))}
            </Row>



            <div className="features">
              <Row className="g-4">
                <Col xs={12} md={4}>
                  <div className="feature-item text-center">
                    <FontAwesomeIcon
                      icon={faChartLine}
                      className="feature-icon"
                    />
                    <h3 className="feature-title">Easy Exchange Policy</h3>
                    <p className="feature-description">
                     We offer hassle free exchange policy
                    </p>
                  </div>
                </Col>
                <Col xs={12} md={4}>
                  <div className="feature-item text-center">
                     <FontAwesomeIcon
                      icon={faCheck}
                      className="feature-icon border-check"
                    />
                    <h3 className="feature-title">7 Days Return Policy</h3>
                    <p className="feature-description">
                      We provide 7 days free return policy
                    </p>
                  </div>
                </Col>
                <Col xs={12} md={4}>
                  <div className="feature-item text-center">
                    <FontAwesomeIcon
                      icon={faHeadset}
                      className="feature-icon"
                    />
                    <h3 className="feature-title">Best customer support</h3>
                    <p className="feature-description">
                     we provide 24/7 customer support
                    </p>
                  </div>
                </Col>
              </Row>
            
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
          </Container>
        </div>
      </div>
    </>
  );
}

export default Home;
