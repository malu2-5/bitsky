import { Container, Row, Col } from "react-bootstrap";
import footerLogo from "../assets/footer-logo.svg";
import telegramLogo from "../assets/icons/telegram.svg";
import discordLogo from "../assets/icons/discord.svg";
import twitterLogo from "../assets/icons/twitter.svg";
import instagramLogo from "../assets/icons/instagram-light.svg";
import youtube from "../assets/icons/youtube-light.svg";

const Footer = () => {
  return (
    <footer className="footer-section position-relative">

      <Container>
        <Row className="gy-4">
          <Col xs={12} md={6} lg={3}>
            <h4 className="brand-title mb-3">
              <img src={footerLogo} alt="Bitsky Logo" className="footer-logo" />
            </h4>
            <p className="footer-content">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
            </p>
          </Col>

          <Col xs={6} md={6} lg={3}>
            <h5 className="footer-heading mb-3">Platform</h5>
            <ul className="footer-menu list-unstyled">
              <li><a href="#" className="footer-link">Casino</a></li>
              <li><a href="#" className="footer-link">Sportsbook</a></li>
              <li><a href="#" className="footer-link">FAQ</a></li>
            </ul>
          </Col>

          <Col xs={6} md={6} lg={3}>
            <h5 className="footer-heading mb-3">About Us</h5>
            <ul className="footer-menu list-unstyled">
              <li><a href="#" className="footer-link">About Us</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms and Conditions</a></li>
              <li><a href="#" className="footer-link">How To Play</a></li>
            </ul>
          </Col>

          <Col xs={12} md={6} lg={3}>
            <h5 className="footer-heading mb-3">Contact Us</h5>
            <ul className="footer-menu list-unstyled">
              <li>Support: <a href="mailto:support@bitsky.com">support@bitsky.com</a></li>
              <li>Partners: <a href="mailto:partners@bitsky.com">partners@bitsky.com</a></li>
              <li>Legal: <a href="mailto:legal@bitsky.com">legal@bitsky.com</a></li>
            </ul>
            <div className="footer-social mt-3">
              <a href="#" className="telegram footer-link">
                <img src={telegramLogo} alt="Telegram" />
              </a>
               <a href="#" className="discord footer-link">
                <img src={discordLogo} alt="Discord" />
              </a>
              <a href="#" className="twitter footer-link">
                <img src={twitterLogo} alt="Twitter" />
              </a>
              <a href="#" className="instagram footer-link">
                <img src={instagramLogo} alt="Instagram" />
              </a>
              <a href="#" className="youtube footer-link">
                <img src={youtube} alt="YouTube" />
              </a>
            </div>
          </Col>
        </Row>
        <div className="footer-bottom text-center">
          2024 Bitsky.bet, All Rights Reserved
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
