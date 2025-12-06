import { Button } from "react-bootstrap";

const PlayNowButton = ({
  variant = "left",
  text = "Play Now",
  onClick,
  className = "",
}) => {
  const transformStyle =
    variant === "left"
      ? "scale(0.92) skewX(15deg) rotate(1deg)"
      : "scale(0.92) skewX(-15deg) rotate(-1deg)";

  return (
    <Button
      variant="primary"
      className={`btn-game ${className}`}
      onClick={onClick}
      style={{
        transform: transformStyle,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span>{text}</span>
    </Button>
  );
};

export default PlayNowButton;
