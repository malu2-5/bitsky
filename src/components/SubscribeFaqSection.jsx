import { Container, Row, Col } from "react-bootstrap";
import bgLeft from "../assets/email.png";
import bgRight from "../assets/faq.png";
import PlayNowButton from "../components/PlayNowButton";

const SubscribeFaqSection = () => {
  return (
    <section className="subscribe-faq-section">
      <Container>
        <Row className="g-4">
          <Col xs={12} md={6}>
            <div className="promo-card left-card">
              <div
                className="card-background"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(66, 0, 77, 0.6), rgba(49, 0, 57, 0.2) 62%, rgba(88, 0, 102, 0) 100%), url(${bgLeft})`,
                }}
              />
              <div className="text-block">
                <h2>Subscribe to our news!</h2>
                <p>
                  Please provide your email to receive regular updates on our
                  promotions and tournaments.
                </p>
                <div className="input-row">
                  <input type="email" placeholder="Your Email Address..." />
                </div>
                <div className="mt-4">
                  <PlayNowButton variant="left" text="Subscribe" />{" "}
                </div>
              </div>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className="promo-card right-card">
              <div
                className="card-background"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(66, 0, 77, 0.6), rgba(49, 0, 57, 0.2) 62%, rgba(88, 0, 102, 0) 100%), url(${bgRight})`,
                }}
              />
              <div className="text-block">
                <h2>Got any questions?</h2>
                <p>
                  Visit our FAQ section for comprehensive information on
                  frequently asked questions.
                </p>
                <div className="mt-4">
                  <PlayNowButton variant="left" text="FAQ Page" />
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SubscribeFaqSection;
