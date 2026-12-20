import { useEffect, useRef, useState } from "react";
import "./Hero.css";

const VIDEO_SRC = "/videos/hero.mp4";
const FALLBACK_SRC = "/images/hero.jpg";

function prefersLighterExperience() {
  if (typeof window === "undefined") return false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = navigator.connection;
  const saveData = connection?.saveData === true;
  const slowNetwork = /(^|-)2g$/.test(connection?.effectiveType ?? "");
  return reduceMotion || saveData || slowNetwork;
}

export default function Hero() {
  const videoRef = useRef(null);
  const [showVideo, setShowVideo] = useState(() => !prefersLighterExperience());
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (prefersLighterExperience()) setShowVideo(false);
    };
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (!showVideo || videoFailed) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise?.catch) {
      playPromise.catch(() => setVideoFailed(true));
    }
    return undefined;
  }, [showVideo, videoFailed]);

  const renderVideo = showVideo && !videoFailed;

  return (
    <section className="hero" aria-label="Timeless beauty — the Desert Sands collection">
      <img
        className="hero__fallback"
        src={FALLBACK_SRC}
        alt="A fine gold rope chain resting on rippled desert sand in high noon light"
        decoding="async"
      />
      {renderVideo && (
        <video
          ref={videoRef}
          className="hero__video"
          src={VIDEO_SRC}
          poster={FALLBACK_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
        />
      )}
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__content">
        <p className="hero__eyebrow">NEW COLLECTION — DESERT SANDS</p>
        <h1 className="hero__title">TIMELESS BEAUTY</h1>
        <p className="hero__lede">
          Fine gold chains, inspired by the enduring nature of the desert,
          make a unique statement.
        </p>
        <a className="btn btn--ghost hero__cta" href="#collections">
          SHOP NOW
        </a>
      </div>
    </section>
  );
}
