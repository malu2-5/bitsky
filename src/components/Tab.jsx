import  { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import CustomForm from "./Form";
import faceShape from "../assets/face.svg";
import star from "../assets/star.svg";

const TabNavigation = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, label: "My Account" },
    { id: 1, label: "Wallet" },
    { id: 2, label: "All Transactions" },
    { id: 3, label: "My Affiliates" },
  ];

  return (
    <Container>
      <Row className="justify-content-center g-0">
        <Col xs="auto" xl="10">
          <div className="tab-container">
            <div className="tab-navigation">
              {tabs.map((tab, index) => (
                <div
                  key={tab.id}
                  className={`tab-group ${activeTab === index ? "active" : ""}`}
                >
                  <div
                    className={`tab-item ${
                      activeTab === index ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(index)}
                  >
                    <div className="tab-bg"></div>
                    <span className="tab-text">{tab.label}</span>
                  </div>

                  {index < tabs.length - 1 && (
                    <div className="divider">
                      <div className="divider-line"></div>
                      <div className="dot dot-left1"></div>
                      <div className="dot dot-right1"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === 0 && (
                <Card className="p-4 shadow-sm custom-card">
                  <div className="arrow-indicator left"></div>
                  <div className="arrow-indicator right"></div>
                  <div className="decor-left"></div>
                  <div className="decor-right"></div>
                  <div className="arrow-down left"></div>
                  <div className="arrow-down right"></div>
                  <div className="card-title">
                    <span>My Account</span>
                    <div className="card-dot left"></div>
                    <div className="card-dot right"></div>
                  </div>

                  <Row>
                    <Col lg="4">
                      <div className="face-shape-section">
                        <div className="square-shape left"></div>
                        <div className="square-shape right"></div>
                        <div className="arrow-shape left"></div>
                        <div className="arrow-shape right"></div>
                        <img
                          src={faceShape}
                          alt="Face shape"
                          className="face-shape"
                        />
                        <div className="star">
                          <img src={star} alt="Star" />
                        </div>
                        <div className="mt-4">
                          <div className="username">
                            <span>First</span>First
                          </div>
                          <div className="name">Name</div>
                        </div>
                      </div>
                    </Col>
                    <Col>
                      <CustomForm />
                    </Col>
                  </Row>
                </Card>
              )}

              {activeTab === 1 && (
                <Card className="p-4 shadow-sm custom-card">
                  <Card.Title>Wallet Details</Card.Title>
                  <Row className="mt-5 justify-content-enter">
                    <Col lg="6 mx-auto">
                      <CustomForm />
                    </Col>
                  </Row>
                </Card>
              )}

              {activeTab === 2 && (
                <Card className="p-4 shadow-sm">
                  <Card.Title>All Transactions</Card.Title>
                  <Row className="mt-5 justify-content-enter">
                    <Col lg="6 mx-auto">
                      <CustomForm />
                    </Col>
                  </Row>
                </Card>
              )}

              {activeTab === 3 && (
                <Card className="p-4 shadow-sm">
                  <Card.Title>My Affiliates</Card.Title>
                  <Row className="mt-5 justify-content-enter">
                    <Col lg="6 mx-auto">
                      <CustomForm />
                    </Col>
                  </Row>
                </Card>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default TabNavigation;
