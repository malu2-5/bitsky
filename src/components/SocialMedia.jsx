import { Container } from "react-bootstrap";
import youtube from "../assets/icons/youtube.svg";
import instagram from "../assets/icons/instagram.svg";
import twitch from "../assets/icons/twitch.svg";
import facebook from "../assets/icons/facebook.svg";
import whatsapp from "../assets/icons/whatsapp.svg";
import tiktok from "../assets/icons/tiktok.svg";
import bgLeft from "../assets/socail-media-bg.png";

const SocialMedia = () => {
  return (
    <section className="social-section">
      <Container>
        <div
          className="social-bg"
          style={{ backgroundImage: `url(${bgLeft})` }}
        >
          <div className="social-media-btn">
            <span>Social Media</span>
          </div>

          <div className="row align-items-center">
            <div className="col-lg-4 col-md-12 mb-4 mb-lg-0">
              <h2 className="follow-title">FOLLOW US ON &gt;&gt;</h2>
            </div>

            <div className="col-lg-8 col-md-12">
              <div className="row g-4">
                <div className="col-12 col-md-6 col-lg-4">
                  <a className="social-card" href="https://www.youtube.com/">
                    <img src={youtube} alt="YouTube" />
                    <span>Youtube</span>
                  </a>
                </div>

                <div className="col-12 col-md-6 col-lg-4">
                  <a className="social-card" href="https://www.instagram.com/">
                    <img src={instagram} alt="Instagram" />
                    <span>Instagram</span>
                  </a>
                </div>

                <div className="col-12 col-md-6 col-lg-4">
                  <a className="social-card" href="https://www.twitch.tv/">
                    <img src={twitch} alt="Twitch" />
                    <span>Twitch</span>
                  </a>
                </div>

                <div className="col-12 col-md-6 col-lg-4">
                  <a className="social-card" href="https://www.facebook.com/">
                    <img src={facebook} alt="Facebook" />
                    <span>Facebook</span>
                  </a>
                </div>

                <div className="col-12 col-md-6 col-lg-4">
                  <a className="social-card" href="https://web.whatsapp.com/">
                    <img src={whatsapp} alt="WhatsApp" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="col-12 col-md-6 col-lg-4">
                  <a className="social-card" href="https://www.tiktok.com/">
                    <img src={tiktok} alt="TikTok" />
                    <span>Tik Tok</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SocialMedia;
