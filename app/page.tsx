"use client";

import { useState } from "react";

const NUMBERS = Array.from({ length: 12 }, (_, index) => index + 1);
const MAX_ATTEMPTS = 6;

type GameStatus = "playing" | "won" | "lost";
type Hint = "higher" | "lower" | "correct" | null;

export default function Home() {
  const [secretNumber, setSecretNumber] = useState(() => getRandomNumber());
  const [guesses, setGuesses] = useState<number[]>([]);
  const [hint, setHint] = useState<Hint>(null);
  const [status, setStatus] = useState<GameStatus>("playing");

  const attemptsLeft = MAX_ATTEMPTS - guesses.length;

  function chooseNumber(number: number) {
    if (status !== "playing" || guesses.includes(number)) return;

    const nextGuesses = [...guesses, number];
    setGuesses(nextGuesses);

    if (number === secretNumber) {
      setHint("correct");
      setStatus("won");
    } else if (nextGuesses.length === MAX_ATTEMPTS) {
      setHint(number < secretNumber ? "higher" : "lower");
      setStatus("lost");
    } else {
      setHint(number < secretNumber ? "higher" : "lower");
    }
  }

  function startNewGame() {
    setSecretNumber((current) => {
      const next = getRandomNumber();
      return next === current ? (next % NUMBERS.length) + 1 : next;
    });
    setGuesses([]);
    setHint(null);
    setStatus("playing");
  }

  const hintContent = {
    higher: {
      icon: "↑",
      title: "Daha büyük!",
      detail: "Aklımdaki sayı daha yukarıda.",
      className: "hint-warm",
    },
    lower: {
      icon: "↓",
      title: "Daha küçük!",
      detail: "Aklımdaki sayı daha aşağıda.",
      className: "hint-cool",
    },
    correct: {
      icon: "✦",
      title: "Buldun!",
      detail: "Sayıyı çözdün. Harika oynadın!",
      className: "hint-success",
    },
  } as const;

  return (
    <main className="game-page">
      <div className="page-glow page-glow-one" aria-hidden="true" />
      <div className="page-glow page-glow-two" aria-hidden="true" />

      <div className="game-container">
        <header className="topbar">
          <a className="brand" href="/" aria-label="Sayı Kulübü ana sayfa">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="brand-name">sayı kulübü</span>
          </a>
          <div className="topbar-label">
            <span className="live-dot" />
            <span>BUGÜNÜN OYUNU</span>
          </div>
        </header>

        <section className="intro" aria-labelledby="game-title">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>KARTLARINI SEÇ · SAYIYI YAKALA</span>
          </div>
          <h1 id="game-title">
            Bir sayı tuttum<span className="title-period">.</span>
            <br />
            <span className="title-subline">Bakalım bulabilecek misin?</span>
          </h1>
          <p className="intro-copy">
            1 ile 12 arasında gizli bir sayı var. Kartlarını seç, ipuçlarını
            takip et ve doğru tahmini bul.
          </p>
        </section>

        <section className="game-board" aria-label="Sayı tahmin oyunu">
          <div className="board-main">
            <div className="board-heading">
              <div>
                <p className="section-kicker">GİZLİ SAYI</p>
                <h2 className="board-title">Bir kart seç</h2>
              </div>
              <span className="range-badge">
                <span className="range-dot" />
                1 — 12
              </span>
            </div>

            <div className="number-grid" aria-label="Tahmin kartları">
              {NUMBERS.map((number, index) => {
                const isGuessed = guesses.includes(number);
                const isCorrect = status === "won" && number === secretNumber;
                const isDisabled = status !== "playing" || isGuessed;

                return (
                  <button
                    key={number}
                    type="button"
                    className={`number-card card-tone-${(index % 6) + 1}${isGuessed ? " is-guessed" : ""}${isCorrect ? " is-correct" : ""}`}
                    onClick={() => chooseNumber(number)}
                    disabled={isDisabled}
                    aria-label={`${number} sayısını tahmin et${isGuessed ? ", seçildi" : ""}`}
                    aria-pressed={isGuessed}
                  >
                    <span className="card-corner">{String(number).padStart(2, "0")}</span>
                    <span className="card-number">{number}</span>
                    <span className="card-spark" aria-hidden="true">
                      ✳
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className={`hint-panel ${hint ? hintContent[hint].className : "hint-idle"}`}
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="hint-icon" aria-hidden="true">
                {hint ? hintContent[hint].icon : "✦"}
              </span>
              <div className="hint-copy">
                <p className="hint-title">
                  {status === "lost"
                    ? "Bu tur sona erdi"
                    : hint
                      ? hintContent[hint].title
                      : "İlk tahminini bekliyorum"}
                </p>
                <p className="hint-detail">
                  {status === "lost"
                    ? `Gizli sayı ${secretNumber} idi. Bir tur daha deneyelim mi?`
                    : hint
                      ? hintContent[hint].detail
                      : "Bir kart seç, sana doğru yönü göstereyim."}
                </p>
              </div>
              {hint && status === "playing" && (
                <span className="hint-direction" aria-hidden="true">
                  {hint === "higher" ? "↑" : "↓"}
                </span>
              )}
            </div>

            {status !== "playing" && (
              <button
                type="button"
                className="replay-button"
                onClick={startNewGame}
              >
                <span aria-hidden="true">↻</span>
                Yeniden Oyna
              </button>
            )}
          </div>

          <aside className="board-sidebar" aria-label="Oyun durumu">
            <div className="sidebar-top">
              <span className="sidebar-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3.5 14.6 9l5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2L9.4 9 12 3.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="sidebar-overline">OYUN KARTI</span>
            </div>

            <div className="attempt-count">
              <span className="attempt-number">{attemptsLeft}</span>
              <span className="attempt-caption">
                <span>kalan</span>
                <span>hak</span>
              </span>
            </div>
            <div
              className="attempt-meter"
              role="progressbar"
              aria-label="Kalan tahmin hakkı"
              aria-valuenow={attemptsLeft}
              aria-valuemin={0}
              aria-valuemax={MAX_ATTEMPTS}
            >
              {Array.from({ length: MAX_ATTEMPTS }, (_, index) => (
                <span
                  key={index}
                  className={index < attemptsLeft ? "meter-segment is-active" : "meter-segment"}
                />
              ))}
            </div>

            <div className="sidebar-divider" />

            <div className="stat-row">
              <span className="stat-label">Deneme sayısı</span>
              <span className="stat-value">{guesses.length}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Aralık</span>
              <span className="stat-value">1–12</span>
            </div>

            <div className="sidebar-note">
              <span className="note-star" aria-hidden="true">
                ✳
              </span>
              <p>
                {status === "won"
                  ? "Sezgin bugün çok güçlü!"
                  : status === "lost"
                    ? "Yeni turda şansını tekrar dene."
                    : "Her tahmin seni biraz daha yaklaştırır."}
              </p>
            </div>
          </aside>
        </section>

        <footer className="page-footer">
          <span>MERAK ET · TAHMİN ET · EĞLEN</span>
          <span className="footer-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>GÜZEL BİR ZİHİN EGZERSİZİ</span>
        </footer>
      </div>
    </main>
  );
}

function getRandomNumber() {
  return Math.floor(Math.random() * NUMBERS.length) + 1;
}
