import React, { useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { gsap } from "gsap";

import bannerBg from "../assets/banner-bg.webp";
import sideImage from "../assets/slot-machine.png";
import coinImage from "../assets/coin.png";
import smallImg from "../assets/text-effect.png";
import PlayNowButton from "../components/PlayNowButton";

const Banner = () => {
  const coinsRef = useRef([]);
  const machineRef = useRef(null);

 const handlePlay = () => {
  console.log("User clicked: PLAY NOW");
  window.location.href = "/myaccount"; 
};


  useEffect(() => {
    const coins = coinsRef.current;

    const positions = [
      { x: -140, y: -60 },
      { x: -140, y: 60 },
      { x: 140, y: -100 },
      { x: 160, y: -40 },
    ];

    coins.forEach((coin, i) => {
      if (!coin) return;

      const { x, y } = positions[i];
      gsap.set(coin, { opacity: 0, scale: 0.5 });

      gsap.to(coin, {
        x,
        y,
        opacity: 1,
        scale: 1.3 + Math.random() * 0.5,
        duration: 0.8 + Math.random() * 0.3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: i * 0.3,
      });
    });
  }, []);

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${bannerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "60px 20px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      \{" "}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "175px",
          background:
            "linear-gradient(180deg, rgba(14,14,14,0) 4.95%, #0E0E0E 100%)",
          pointerEvents: "none",
          zIndex: 6,
        }}
      ></div>
      <Container style={{ position: "relative", zIndex: 2 }}>
        <Row className="align-items-center">
          <Col xs={12} md={6} className="text-center mb-4">
            <img
              src={smallImg}
              alt="Text Effect"
              className="w-100"
              loading="lazy"
            />
            <h1 className="banner-title mt-3">In Bitsky</h1>
            <PlayNowButton onClick={handlePlay} className="xl" />
          </Col>
          <Col
            xs={12}
            md={6}
            className="d-flex justify-content-end align-items-end"
            style={{
              minHeight: "500px",
              position: "relative",
            }}
          >
            <div
              ref={machineRef}
              style={{
                position: "absolute",
                bottom: "-20px",
                right: "0",
                width: "541px",
                height: "709px",
                maxWidth: "100%",
              }}
            >
              <img
                src={sideImage}
                alt="Slot Machine"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  position: "absolute",
                  bottom: "-20%",
                  right: 0,
                  zIndex: 5,
                }}
              />

              {[0, 1, 2, 3].map((i) => (
                <img
                  key={i}
                  src={coinImage}
                  alt="coin"
                  ref={(el) => (coinsRef.current[i] = el)}
                  style={{
                    position: "absolute",
                    width: "50px",
                    height: "50px",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 6,
                    pointerEvents: "none",
                  }}
                />
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;
