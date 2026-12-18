"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const PIN_LENGTH = 6;
const PIN_NUMBER = "111111"; // need to link the "correct" pin number to backend for individual accounts
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "Del"];

export default function KeypadPage() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [hasError, setHasError] = useState(false);

  function pressKey(key: string) {
    setHasError(false);
    if (key === "Clear") {
      setPin("");
    } else if (key === "Del") {
      setPin(pin.slice(0, -1));
    } else if (pin.length < PIN_LENGTH) {
      setPin(pin + key);
    }
  }

  function pinDotColour(i: number) {
    if (hasError) {
      return "border-red-500 bg-red-500";
    } else if (i < pin.length) {
      return "border-black bg-black";
    } else {
      return "border-black";
    }
  }

  useEffect(() => {
    if (pin.length < PIN_LENGTH) return;
    if (pin === PIN_NUMBER) {
      router.push("/inventory");
    } else {
      setHasError(true);
      setPin("");
    }
  }, [pin, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5">
      <h1 className="text-5xl font-bold">Shelf Life</h1>

      <div className="flex gap-5">
        {Array.from({ length: PIN_LENGTH }, (_, i) => (
          <span
            key={i}
            className={`h-5 w-5 rounded-full border-2 ${pinDotColour(i)}`}
          />
        ))}
      </div>

      <p className="h-5 text-red-500">
        {hasError && "Incorrect PIN, please try again"}
      </p>

      <div className="grid w-full max-w-[500px] grid-cols-3 border-l border-t border-black">
        {KEYS.map((key) => (
          <button
            key={key}
            onClick={() => pressKey(key)}
            className="h-36 border-b border-r border-black bg-neutral-300 text-5xl hover:bg-neutral-200 active:bg-neutral-400"
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
