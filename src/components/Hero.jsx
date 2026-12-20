import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-label="Timeless beauty — the Desert Sands collection">
      <img
        className="hero__media"
        src="/images/hero.jpg"
        alt="A fine gold rope chain resting on rippled desert sand in high noon light"
      />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__content">
        <p className="hero__eyebrow">New Collection — Desert Sands</p>
        <h1 className="hero__title">Timeless Beauty</h1>
        <p className="hero__lede">
          Fine gold chains, inspired by the enduring nature of the desert,
          make a unique statement.
        </p>
        <a className="btn btn--ghost hero__cta" href="#collections">
          Shop Now
        </a>
      </div>
    </section>
  );
}
