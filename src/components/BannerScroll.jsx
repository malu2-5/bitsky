import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import arrowImg from "../assets/icons/down-arrow.svg";

const BannerScroll = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const leftWrap = leftRef.current;
    const rightWrap = rightRef.current;

    if (leftWrap) {
      gsap.to(leftWrap, {
        xPercent: -50,
        duration: 10,
        repeat: -1,
        ease: "linear",
      });
    }

    if (rightWrap) {
      gsap.fromTo(
        rightWrap,
        { xPercent: 0 },
        {
          xPercent: 50,
          duration: 10,
          repeat: -1,
          ease: "linear",
        }
      );
    }
  }, []);

  return (
    <div className="banner-scroll">
      <div className="scrolling-texts left">
        <div className="scroll-wrap" ref={leftRef}>
          <div className="text">
            Welcome to <span className="text-primary">Bitsky</span>
          </div>
          <div className="text">
            Welcome to <span className="text-primary">Bitsky</span>
          </div>
        </div>
      </div>
      <div className="arrow">
        <img src={arrowImg} alt="Down Arrow" />
      </div>
      <div className="scrolling-texts right">
        <div className="scroll-wrap" ref={rightRef}>
          <div className="text">
            Welcome to <span className="text-primary">Bitsky</span>
          </div>
          <div className="text">
            Welcome to <span className="text-primary">Bitsky</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerScroll;
