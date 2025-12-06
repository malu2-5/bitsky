import { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import PlayNowButton from "../components/PlayNowButton";
import star from "../assets/star.svg";
import badgeImg from "../assets/badge.svg";

const CustomForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    dob: "",
    email: "",
    phone: "",
  });

  const [activeIndex, setActiveIndex] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    for (let key in formData) {
      if (formData[key].trim() === "") {
        return {
          valid: false,
          message: `Please fill in your ${key}`,
          type: "error",
        };
      }
    }

    const dobPattern = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if (!dobPattern.test(formData.dob)) {
      return {
        valid: false,
        message: "Please enter a valid Date of Birth (DD/MM/YYYY)",
        type: "error",
      };
    }

    return { valid: true };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateForm();

    if (!validation.valid) {
      setAlertMessage(
        <div className="alert-content">
          <img src={star} alt="Error" className="alert-image" />
          <span>{validation.message}</span>
        </div>
      );
      setShowAlert(true);
      return;
    }

    setAlertMessage(
      <div className="alert-content">
        <img src={badgeImg} alt="Game Start" className="alert-image" />
        <span>Welcome! Your game is starting...</span>
      </div>
    );
    setShowAlert(true);
  };

  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => setShowAlert(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showAlert]);

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group
        className={`input-bg ${activeIndex === 0 ? "active" : ""}`}
        onFocus={() => setActiveIndex(0)}
        onBlur={() => setActiveIndex(null)}
      >
        <div className="connector-dot left">
          <div className="connector-bg"></div>
        </div>
        <div className="connector-dot right">
          <div className="connector-bg"></div>
        </div>
        <Row>
          <Col>
            <Form.Control
              type="text"
              placeholder="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
            />
          </Col>
          <Col>
            <Form.Control
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
            />
          </Col>
        </Row>
      </Form.Group>
      <Form.Group
        className={`input-bg ${activeIndex === 1 ? "active" : ""}`}
        onFocus={() => setActiveIndex(1)}
        onBlur={() => setActiveIndex(null)}
      >
        <div className="connector-dot left">
          <div className="connector-bg"></div>
        </div>
        <div className="connector-dot right">
          <div className="connector-bg"></div>
        </div>
        <Row>
          <Col>
            <Form.Control
              type="text"
              placeholder="User Name"
              name="userName"
              value={formData.userName}
              onChange={handleInputChange}
            />
          </Col>
          <Col>
            <Form.Control
              type="text"
              placeholder="Date of Birth"
              name="dob"
              value={formData.dob}
              onChange={handleInputChange}
            />
          </Col>
        </Row>
      </Form.Group>
      <Form.Group
        className={`input-bg ${activeIndex === 2 ? "active" : ""}`}
        onFocus={() => setActiveIndex(2)}
        onBlur={() => setActiveIndex(null)}
      >
        <div className="connector-dot left">
          <div className="connector-bg"></div>
        </div>
        <div className="connector-dot right">
          <div className="connector-bg"></div>
        </div>
        <Row>
          <Col>
            <Form.Control
              type="email"
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </Col>
          <Col>
            <Form.Control
              type="tel"
              placeholder="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </Col>
        </Row>
      </Form.Group>

      <div className="d-flex justify-content-end mt-3">
        <PlayNowButton type="submit" variant="right" text="Play Now" />
      </div>

      {showAlert && (
        <div className="gaming-alert" onClick={() => setShowAlert(false)}>
          {alertMessage}
        </div>
      )}
    </Form>
  );
};

export default CustomForm;
