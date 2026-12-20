import { SparkleIcon } from "./Icons.jsx";
import "./ShippingMarquee.css";

const TEXT = "Buy More Than $150 And Get Free Shipping Worldwide";

function Group({ hidden = false }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span className="ship-item" key={index}>
          <SparkleIcon size={13} />
          <span>{TEXT}</span>
        </span>
      ))}
    </div>
  );
}

export default function ShippingMarquee() {
  return (
    <section className="ship-strip" aria-label="Complimentary worldwide shipping over $150">
      <div className="marquee">
        <div className="marquee__track">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  );
}
