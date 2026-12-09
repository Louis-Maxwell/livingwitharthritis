import "./MotivationMarquee.css";

const MESSAGE = "Nothing is impossible until you make it happen !!";

export default function MotivationMarquee() {
  return (
    <section className="motivation-marquee no-print" aria-label="A little encouragement">
      <p className="motivation-marquee__text">{MESSAGE}</p>
    </section>
  );
}
