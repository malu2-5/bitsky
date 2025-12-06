import { useState } from "react";
import { Container } from "react-bootstrap";
import heart from "../assets/icons/heart.svg";
import game1 from "../assets/games/hit-the-route.png";
import game2 from "../assets/games/lucky-dama-mureta.png";
import game3 from "../assets/games/lucky-dama-muerta-1.png";
import game4 from "../assets/games/lucky-blue.png";
import game5 from "../assets/games/luck-magic.png";
import game6 from "../assets/games/hello-easter.png";
import game7 from "../assets/games/jogo-bicho.png";
import game8 from "../assets/games/joker-queen.png";
import game9 from "../assets/games/journey-flirt.png";
import game10 from "../assets/games/lady-wolf-moon.png";

import PlayNowButton from "../components/PlayNowButton";

const PopularGames = () => {
  const [clicked, setClicked] = useState(false);
  const [sparks, setSparks] = useState([]);

  const handleClick = () => {
    setClicked(!clicked);

    if (!clicked) {
      const newSparks = Array.from({ length: 5 }, () => ({
        id: Math.random(),
        x: `${Math.floor(Math.random() * 20 - 10)}px`,
        y: `${Math.floor(Math.random() * 20 - 10)}px`,
      }));

      setSparks(newSparks);
      setTimeout(() => setSparks([]), 600);
    }
  };
  const games = [
    game1,
    game2,
    game3,
    game4,
    game5,
    game6,
    game7,
    game8,
    game9,
    game10,
  ];

  return (
    <section className="popular-games">
      <Container>
        <h2 className="title">Popular Games</h2>
        <div className="game-grid">
          {games.map((game, index) => (
            <div className="game-card" key={index}>
              <div
                className={`icon bg ${clicked ? "clicked" : ""}`}
                onClick={handleClick}
              >
                <img src={heart} alt="wishlist" width={16} height={16} />
                {sparks.map((spark) => (
                  <span
                    key={spark.id}
                    className="sparkle"
                    style={{ "--x": spark.x, "--y": spark.y }}
                  />
                ))}
              </div>
              <div className="game-image">
                <img src={game} alt={`Game ${index + 1}`} />
              </div>
              <PlayNowButton
                onClick={() => console.log(`Play Game ${index + 1}`)}
                variant="right"
                text="Play Now"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PopularGames;
