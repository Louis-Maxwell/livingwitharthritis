import { useState } from "react";
import "./MotivationMarquee.css";

const MESSAGE = "Free arthritis guides, exercises and support from Living With Arthritis";

export default function MotivationMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="motivation-marquee no-print" aria-label="A little encouragement">
      <div className="motivation-marquee__viewport">
        <div className="motivation-marquee__track" data-paused={paused}>
          <p className="motivation-marquee__text">{MESSAGE}</p>
          <p className="motivation-marquee__text" aria-hidden="true">{MESSAGE}</p>
        </div>
      </div>
      <button
        type="button"
        className="motivation-marquee__toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Resume scrolling message" : "Pause scrolling message"}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}
