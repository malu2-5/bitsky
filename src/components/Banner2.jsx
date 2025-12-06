import { Container, Row, Col } from "react-bootstrap";
import male from "../assets/male.png";
import female from "../assets/female.png";
import PlayNowButton from "../components/PlayNowButton";

const BannerCards = () => {
  return (
    <section className="banner-cards">
      <Container>
        <Row className="justify-content-center g-4">
          <Col xs={12} md={6}>
            <div className="promo-card-wrapper">
              <img
                className="character-img left-character"
                src={male}
                alt="Character 1"
              />
              <div className="card promo-card card-left">
                <div className="promo-content">
                  <h2>
                    Refer Your Friend
                    <br /> and Earn Rewards!
                  </h2>
                  <p>
                    Refer your friends and enjoy exclusive bonuses and
                    discounts.
                  </p>
                  <PlayNowButton variant="left" />
                </div>
              </div>
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div className="promo-card-wrapper">
              <img
                className="character-img right-character"
                src={female}
                alt="Character 2"
              />
              <div className="card promo-card card-right">
                <div className="promo-content">
                  <h2>
                    Where the excitement
                    <br />
                    knows no bounds
                  </h2>
                  <p>
                    Experience unparalleled joy with our exclusive perks, from
                    high-stakes adventures to unforgettable triumphs!
                  </p>
                  <PlayNowButton variant="right" />
                </div>
              </div>
            </div>
          </Col>
        </Row>
        <div
          className="banner-market"
          onClick={() => (window.location.href = "/myaccount")}
        ></div>
      </Container>
    </section>
  );
};

export default BannerCards;
