import { Link } from "react-router-dom";
import { SparkleIcon } from "./Icons.jsx";

const MESSAGE = "Free Shipping on Orders Over $150!";
const REPEATS = 6;

function Group({ hidden = false }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {Array.from({ length: REPEATS }).map((_, index) => (
        <span className="ticker__item" key={index}>
          <span>{MESSAGE}</span>
          <Link className="ticker__link" to="/#featured" tabIndex={hidden ? -1 : 0}>
            Shop Now
          </Link>
          <SparkleIcon size={11} />
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementTicker() {
  return (
    <div className="ticker">
      <div className="marquee">
        <div className="marquee__track">
          <Group />
          <Group hidden />
        </div>
      </div>
    </div>
  );
}
