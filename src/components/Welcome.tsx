import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const FONT_WEIGHTS = {
  subtitle: { min: 300, max: 600, default: 300 },
  title: { min: 400, max: 900, default: 400 },
};

const renderText = (
  text: string,
  className: string | undefined,
  baseWeight = 400,
) => {
  return [...text].map((char, i) => (
    <span
      key={i}
      className={className}
      style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

const setupTextHover = (
  container: HTMLElement | null,
  type: keyof typeof FONT_WEIGHTS,
) => {
  if (!container) return () => {};

  const letters = container.querySelectorAll("span");
  const { min, max, default: base } = FONT_WEIGHTS[type];

  const animateLetter = (letter: any, weight: any, duration = 0.25) => {
    return gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${weight}`,
    });
  };

  const handleMouseMove = (e: { clientX: number }) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;

    letters.forEach((letter) => {
        const { left: l, width: w } = letter.getBoundingClientRect();
        const distance = Math.abs(mouseX - (l - left + w / 2));
        const intensity = Math.exp(-(distance ** 2) / 20000);

        animateLetter(letter, min + (max - min) * intensity);
      });
  };
  const handleMouseLeave= () =>
    letters.forEach((letter) => animateLetter(letter, base, 0.75));

  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(()=>{
    const titleCleanup = setupTextHover(titleRef.current, "title");
    const subtitleCleanup = setupTextHover(subtitleRef.current, "subtitle");

    return () =>{
        subtitleCleanup?.();
        titleCleanup?.();
    }
  });

  return (
    <section id="welcome">
      <p ref={subtitleRef}>
        {renderText(
          "Yoo, I'm Blaze! Welcome to my,",
          "text-3xl font-georama",
          300,
        )}
      </p>
      <h1 ref={titleRef} className="mt-7">
        {renderText("portfolio", "text-9xl italic font-georama")}
      </h1>

      <div className="small-screen">
        <p>Designed for Desktops and Tablets Only.</p>
      </div>
    </section>
  );
};

export default Welcome;
