"use client";

import { useState } from "react";

const CARDS = [
  {
    id: 0,
    power: 1,
    bgColor: "bg-yellow-300",
    borderColor: "border-yellow-500",
    textColor: "text-slate-900",
    numbers: [
      1, 3, 5, 7, 9, 11, 13, 15,
      17, 19, 21, 23, 25, 27, 29, 31,
      33, 35, 37, 39, 41, 43, 45, 47,
      49, 51, 53, 55, 57, 59, 61, 63,
    ],
  },
  {
    id: 1,
    power: 2,
    bgColor: "bg-cyan-300",
    borderColor: "border-cyan-500",
    textColor: "text-slate-900",
    numbers: [
      2, 3, 6, 7, 10, 11, 14, 15,
      18, 19, 22, 23, 26, 27, 30, 31,
      34, 35, 38, 39, 42, 43, 46, 47,
      50, 51, 54, 55, 58, 59, 62, 63,
    ],
  },
  {
    id: 2,
    power: 4,
    bgColor: "bg-green-400",
    borderColor: "border-green-600",
    textColor: "text-slate-900",
    numbers: [
      4, 5, 6, 7, 12, 13, 14, 15,
      20, 21, 22, 23, 28, 29, 30, 31,
      36, 37, 38, 39, 44, 45, 46, 47,
      52, 53, 54, 55, 60, 61, 62, 63,
    ],
  },
  {
    id: 3,
    power: 8,
    bgColor: "bg-stone-300",
    borderColor: "border-stone-500",
    textColor: "text-slate-900",
    numbers: [
      8, 9, 10, 11, 12, 13, 14, 15,
      24, 25, 26, 27, 28, 29, 30, 31,
      40, 41, 42, 43, 44, 45, 46, 47,
      56, 57, 58, 59, 60, 61, 62, 63,
    ],
  },
  {
    id: 4,
    power: 16,
    bgColor: "bg-white",
    borderColor: "border-slate-300",
    textColor: "text-slate-900",
    numbers: [
      16, 17, 18, 19, 20, 21, 22, 23,
      24, 25, 26, 27, 28, 29, 30, 31,
      48, 49, 50, 51, 52, 53, 54, 55,
      56, 57, 58, 59, 60, 61, 62, 63,
    ],
  },
  {
    id: 5,
    power: 32,
    bgColor: "bg-blue-600",
    borderColor: "border-blue-800",
    textColor: "text-white",
    numbers: [
      32, 33, 34, 35, 36, 37, 38, 39,
      40, 41, 42, 43, 44, 45, 46, 47,
      48, 49, 50, 51, 52, 53, 54, 55,
      56, 57, 58, 59, 60, 61, 62, 63,
    ],
  },
];

export default function SayiTahminOyunu() {
  const [step, setStep] = useState<"intro" | "playing" | "result">("intro");
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  const handleStart = () => {
    setStep("playing");
    setCurrentCardIndex(0);
    setTotalScore(0);
  };

  const handleAnswer = (isPresent: boolean) => {
    if (isPresent) {
      setTotalScore((prev) => prev + CARDS[currentCardIndex].power);
    }

    if (currentCardIndex < CARDS.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setStep("result");
    }
  };

  const currentCard = CARDS[currentCardIndex];

  return (
    <main className="min-h-screen bg-purple-200 flex flex-col items-center justify-center p-4 font-sans">
      <div className="max-w-xl w-full bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 text-center">
        <h1 className="text-3xl font-extrabold text-purple-900 mb-2">
          Sihirli Sayı Tahmini
        </h1>

        {step === "intro" && (
          <div className="space-y-6 mt-4">
            <p className="text-lg text-slate-700">
              Aklından <strong>1 ile 63</strong> arasında bir sayı tut.
              Sana göstereceğim 6 kartta bu sayının olup olmadığını söyle,
              aklındaki sayıyı bulayım!
            </p>
            <button
              onClick={handleStart}
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-lg transition shadow-md cursor-pointer"
            >
              Sayıyı Tuttum, Başla!
            </button>
          </div>
        )}

        {step === "playing" && (
          <div className="space-y-6 mt-4">
            <div className="flex justify-between items-center text-sm font-semibold text-purple-800">
              <span>Kart {currentCardIndex + 1} / {CARDS.length}</span>
              <span>Tuttuğun sayı bu kartta var mı?</span>
            </div>

            <div
              className={`${currentCard.bgColor} ${currentCard.borderColor} ${currentCard.textColor} border-4 rounded-xl p-4 shadow-inner`}
            >
              <div className="grid grid-cols-8 gap-2 text-lg md:text-xl font-bold">
                {currentCard.numbers.map((num) => (
                  <div
                    key={num}
                    className="py-2 rounded bg-black/5 flex items-center justify-center"
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 justify-center pt-2">
              <button
                onClick={() => handleAnswer(true)}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-lg transition shadow cursor-pointer"
              >
                EVET, Var
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-lg transition shadow cursor-pointer"
              >
                HAYIR, Yok
              </button>
            </div>
          </div>
        )}

        {step === "result" && (
          <div className="space-y-6 mt-4">
            <p className="text-lg text-slate-700">Aklından tuttuğun sayı:</p>
            <div className="text-6xl font-black text-purple-700 py-4">
              {totalScore === 0 ? "1-63 arası bir sayı seçmedin!" : totalScore}
            </div>
            <button
              onClick={handleStart}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition shadow cursor-pointer"
            >
              Tekrar Oyna
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
