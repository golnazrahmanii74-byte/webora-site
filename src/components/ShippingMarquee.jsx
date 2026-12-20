import { SparkleIcon } from "./Icons.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import "./ShippingMarquee.css";

function Group({ hidden = false, text }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span className="ship-item" key={index}>
          <SparkleIcon size={13} />
          <span>{text}</span>
        </span>
      ))}
    </div>
  );
}

export default function ShippingMarquee() {
  const { t } = useLanguage();

  return (
    <section className="ship-strip" aria-label={t.shippingMarquee.aria}>
      <div className="marquee">
        <div className="marquee__track">
          <Group text={t.shippingMarquee.text} />
          <Group text={t.shippingMarquee.text} hidden />
        </div>
      </div>
    </section>
  );
}
