import { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Dropdown } from "react-bootstrap";
import badgeImg from "../assets/badge.svg";
import plusIcon from "../assets/icons/plus.svg";
import chevrondownIcon from "../assets/icons/chevron-down.svg";
import avatarImg from "../assets/user.jpg";
import gsap from "gsap";

const Header = () => {
  const [amount, setAmount] = useState(10000);
  const badgeRef = useRef(null);

  const handleAddAmount = () => {
    setAmount((prev) => prev + 1000);
  };

  useEffect(() => {
    gsap.to(badgeRef.current, {
      scale: 1.15,
      duration: 0.6,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <header>
      <Container fluid className="p-0">
        <Row className="align-items-center justify-content-between g-0">
          <Col xs="auto">
            <a className="brand">In Bitsky</a>
            <Dropdown align="end" className="profile-dropdown d-lg-none">
              <Dropdown.Toggle className="profile-toggle" id="dropdown-basic">
                <div className="avatar-section">
                  <img src={avatarImg} alt="User" className="avatar" />
                </div>
                <img src={chevrondownIcon} alt="" className="dropdown-arrow" />
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item>Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Col>
          <Col>
            <div className="header-right">
              <Row className="gx-0 gy-4 justify-content-center justify-content-lg-between align-items-center">
                <Col xs="auto">
                  <div className="header-badge">
                    <div className="badge-icon">
                      <img
                        src={badgeImg}
                        alt="Badge"
                        className="img-badge"
                        ref={badgeRef}
                      />
                    </div>
                    <span>Off Market</span>
                  </div>
                </Col>

                <Col xs="auto">
                  <div className="balance-box">
                    <span className="amount">{amount.toLocaleString()}</span>
                    <span className="currency">USD</span>
                    <button className="add-btn" onClick={handleAddAmount}>
                      <img src={plusIcon} alt="Plus" className="img-plus" />
                    </button>
                  </div>
                </Col>

                <Col xs="auto">
                  <Dropdown
                    align="end"
                    className="profile-dropdown d-none d-lg-block"
                  >
                    <Dropdown.Toggle
                      className="profile-toggle"
                      id="dropdown-basic"
                    >
                      <div className="avatar-section">
                        <img src={avatarImg} alt="User" className="avatar" />
                      </div>
                      <span className="username">John123</span>
                      <img
                        src={chevrondownIcon}
                        alt=""
                        className="dropdown-arrow"
                      />
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      <Dropdown.Item>Logout</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
