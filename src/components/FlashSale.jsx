import { useEffect, useState } from "react";
import Reveal from "./Reveal.jsx";
import { CheckIcon, SparkleIcon } from "./Icons.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatCount, interpolate } from "../i18n/format.js";
import "./FlashSale.css";

const CODE = "SAVE20";
const OFFER_DAYS = 3;

function getOfferEnd() {
  const end = new Date();
  end.setDate(end.getDate() + OFFER_DAYS);
  end.setHours(23, 59, 59, 999);
  return end.getTime();
}

function getRemaining(target) {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1_000) % 60,
  };
}

export default function FlashSale() {
  const { lang, t } = useLanguage();
  const [target] = useState(getOfferEnd);
  const [remaining, setRemaining] = useState(() => getRemaining(target));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — the code stays visible to copy by hand */
    }
  };

  const units = [
    { label: t.flashSale.days, value: remaining.days },
    { label: t.flashSale.hours, value: remaining.hours },
    { label: t.flashSale.minutes, value: remaining.minutes },
    { label: t.flashSale.seconds, value: remaining.seconds },
  ];

  return (
    <section className="flash-sale" aria-labelledby="flash-title">
      <div className="container flash-sale__inner">
        <Reveal className="flash-sale__intro">
          <span className="eyebrow">{t.flashSale.eyebrow}</span>
          <h2 id="flash-title">{t.flashSale.title}</h2>
          <p>{t.flashSale.text}</p>
        </Reveal>

        <div className="countdown" role="timer" aria-label={t.flashSale.timerAria}>
          {units.map((unit) => (
            <div className="countdown__unit" key={unit.label}>
              <span className="countdown__value">{formatCount(unit.value, lang)}</span>
              <span className="countdown__label">{unit.label}</span>
            </div>
          ))}
        </div>

        <div className="flash-sale__code">
          <span className="flash-sale__code-label">{t.flashSale.useCode}</span>
          <button
            type="button"
            className="code-box"
            onClick={copyCode}
            aria-label={interpolate(t.flashSale.copyAria, { code: CODE })}
          >
            <span className="code-box__value">{CODE}</span>
            {copied ? <CheckIcon size={15} /> : <SparkleIcon size={15} />}
          </button>
          <span className="flash-sale__copied" aria-live="polite">
            {copied ? t.flashSale.copied : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
