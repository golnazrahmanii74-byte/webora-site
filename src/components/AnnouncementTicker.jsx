import { Link } from "react-router-dom";
import { SparkleIcon } from "./Icons.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

const REPEATS = 6;

function Group({ hidden = false, message, shopNow }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {Array.from({ length: REPEATS }).map((_, index) => (
        <span className="ticker__item" key={index}>
          <span>{message}</span>
          <Link className="ticker__link" to="/#featured" tabIndex={hidden ? -1 : 0}>
            {shopNow}
          </Link>
          <SparkleIcon size={11} />
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementTicker() {
  const { t } = useLanguage();

  return (
    <div className="ticker">
      <div className="marquee">
        <div className="marquee__track">
          <Group message={t.ticker.message} shopNow={t.ticker.shopNow} />
          <Group message={t.ticker.message} shopNow={t.ticker.shopNow} hidden />
        </div>
      </div>
    </div>
  );
}
